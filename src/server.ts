
import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type EmailWorkerEnv = {
  GOOGLE_APPS_SCRIPT_URL?: string;
  EMAIL_API_TOKEN?: string;
};

type NitroRequest = Request & {
  runtime?: {
    cloudflare?: {
      env?: EmailWorkerEnv;
    };
  };
};

type ServerEntry = {
  fetch: (request: Request) => Promise<Response> | Response;
};

type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
};

type OrderItem = {
  product: {
    name: string;
    price: number;
  };
  quantity: number;
};

let serverEntry: ServerEntry | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (serverEntry) return serverEntry;

  const module = await import("@tanstack/react-start/server-entry");

  serverEntry = (module.default ?? module) as ServerEntry;

  return serverEntry;
}

function jsonResponse(
  data: Record<string, unknown>,
  status = 200,
): Response {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function encodeBase64(bytes: Uint8Array): string {
  let binary = "";

  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(
      ...bytes.subarray(i, i + 0x8000),
    );
  }

  return btoa(binary);
}

type CloudflareGlobal = typeof globalThis & {
  __env__?: EmailWorkerEnv;
};

function getCloudflareEnv(request: Request): EmailWorkerEnv | undefined {
  const requestEnv = (request as NitroRequest).runtime?.cloudflare?.env;
  const workerEnv = (globalThis as CloudflareGlobal).__env__;

  return requestEnv ?? workerEnv;
}

async function handleOrderEmail(
  request: Request,
  env: EmailWorkerEnv | undefined,
): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse(
      { error: "Method not allowed." },
      405,
    );
  }

  const origin = request.headers.get("Origin");

  if (origin && origin !== new URL(request.url).origin) {
    return jsonResponse(
      { error: "Invalid request origin." },
      403,
    );
  }

  if (!env?.GOOGLE_APPS_SCRIPT_URL || !env.EMAIL_API_TOKEN) {
    console.error(
      "Order email secrets are not available in Cloudflare runtime.",
    );

    return jsonResponse(
      { error: "Email service is not configured." },
      503,
    );
  }

  let scriptUrl: URL;

  try {
    scriptUrl = new URL(env.GOOGLE_APPS_SCRIPT_URL);

    if (
      scriptUrl.protocol !== "https:" ||
      scriptUrl.hostname !== "script.google.com"
    ) {
      return jsonResponse(
        { error: "Invalid email service configuration." },
        500,
      );
    }
  } catch {
    return jsonResponse(
      { error: "Invalid email service configuration." },
      500,
    );
  }

  const contentLength = Number(
    request.headers.get("Content-Length") ?? 0,
  );

  if (contentLength > 6 * 1024 * 1024) {
    return jsonResponse(
      { error: "Request is too large." },
      413,
    );
  }

  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return jsonResponse(
      { error: "Invalid form data." },
      400,
    );
  }

  const orderNumber = formData.get("orderNumber");
  const customerValue = formData.get("customer");
  const itemsValue = formData.get("items");
  const totalValue = formData.get("total");
  const paymentMethod = formData.get("paymentMethod");
  const transactionId = formData.get("transactionId");

  if (
    typeof orderNumber !== "string" ||
    !orderNumber.trim() ||
    typeof customerValue !== "string" ||
    typeof itemsValue !== "string" ||
    typeof totalValue !== "string" ||
    (paymentMethod !== "cod" && paymentMethod !== "online")
  ) {
    return jsonResponse(
      { error: "Missing or invalid order details." },
      400,
    );
  }

  let customer: Customer;
  let parsedItems: unknown;

  try {
    const parsedCustomer: unknown = JSON.parse(customerValue);
    parsedItems = JSON.parse(itemsValue);

    if (!isRecord(parsedCustomer)) {
      return jsonResponse(
        { error: "Invalid customer details." },
        400,
      );
    }

    const customerFields = [
      "name",
      "email",
      "phone",
      "address",
      "city",
      "postalCode",
      "country",
    ] as const;

    for (const field of customerFields) {
      const value = parsedCustomer[field];

      if (
        typeof value !== "string" ||
        !value.trim() ||
        value.length > 500
      ) {
        return jsonResponse(
          { error: "Invalid customer details." },
          400,
        );
      }
    }

    const email = parsedCustomer["email"] as string;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse(
        { error: "Invalid customer email address." },
        400,
      );
    }

    customer = {
      name: (parsedCustomer["name"] as string).trim(),
      email: email.trim(),
      phone: (parsedCustomer["phone"] as string).trim(),
      address: (parsedCustomer["address"] as string).trim(),
      city: (parsedCustomer["city"] as string).trim(),
      postalCode: (parsedCustomer["postalCode"] as string).trim(),
      country: (parsedCustomer["country"] as string).trim(),
    };
  } catch {
    return jsonResponse(
      { error: "Invalid customer or item data." },
      400,
    );
  }

  if (
    !Array.isArray(parsedItems) ||
    parsedItems.length === 0 ||
    parsedItems.length > 50
  ) {
    return jsonResponse(
      { error: "Invalid order items." },
      400,
    );
  }

  const total = Number(totalValue);

  if (
    !Number.isFinite(total) ||
    total < 0 ||
    total > 100000000
  ) {
    return jsonResponse(
      { error: "Invalid order total." },
      400,
    );
  }

  const safeItems: OrderItem[] = [];

  for (const item of parsedItems) {
    if (!isRecord(item) || !isRecord(item["product"])) {
      return jsonResponse(
        { error: "Invalid order item." },
        400,
      );
    }

    const product = item["product"];
    const name = product["name"];
    const price = product["price"];
    const quantity = item["quantity"];

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 200 ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price < 0 ||
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 10000
    ) {
      return jsonResponse(
        { error: "Invalid order item." },
        400,
      );
    }

    safeItems.push({
      product: {
        name: name.trim(),
        price,
      },
      quantity,
    });
  }

  const paymentProof = formData.get("paymentProof");

  let attachment:
    | {
      name: string;
      mimeType: string;
      data: string;
    }
    | null = null;

  if (paymentProof instanceof File && paymentProof.size > 0) {
    if (
      paymentProof.size > 5 * 1024 * 1024 ||
      ![
        "image/jpeg",
        "image/png",
        "image/webp",
      ].includes(paymentProof.type)
    ) {
      return jsonResponse(
        {
          error:
            "Payment screenshot must be JPG, PNG or WEBP and under 5 MB.",
        },
        400,
      );
    }

    attachment = {
      name: paymentProof.name.slice(0, 100),
      mimeType: paymentProof.type,
      data: encodeBase64(
        new Uint8Array(
          await paymentProof.arrayBuffer(),
        ),
      ),
    };
  }

  if (paymentMethod === "online" && !attachment) {
    return jsonResponse(
      { error: "Online payment screenshot is required." },
      400,
    );
  }

  const payload = {
    token: env.EMAIL_API_TOKEN,
    orderNumber: orderNumber.trim().slice(0, 100),
    customer,
    items: safeItems,
    total,
    paymentMethod,
    transactionId:
      paymentMethod === "online" &&
        typeof transactionId === "string"
        ? transactionId.trim().slice(0, 200)
        : "",
    paymentProof: attachment,
  };

  try {
    const scriptResponse = await fetch(
      scriptUrl.toString(),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        redirect: "follow",
      },
    );

    const responseText = await scriptResponse.text();

    if (!scriptResponse.ok) {
      console.error(
        "Google Apps Script returned status:",
        scriptResponse.status,
      );

      return jsonResponse(
        { error: "Email service request failed." },
        502,
      );
    }

    let scriptResult: unknown;

    try {
      scriptResult = JSON.parse(responseText);
    } catch {
      console.error(
        "Unexpected Google Apps Script response.",
      );

      return jsonResponse(
        { error: "Invalid email service response." },
        502,
      );
    }

    if (
      !isRecord(scriptResult) ||
      scriptResult["success"] !== true
    ) {
      console.error(
        "Google Apps Script did not confirm email delivery.",
      );

      return jsonResponse(
        { error: "Email could not be sent." },
        502,
      );
    }

    return jsonResponse({
      success: true,
      message: "Order emails processed successfully.",
    });
  } catch (error) {
    console.error(
      "Order email request failed:",
      error,
    );

    return jsonResponse(
      { error: "Unable to contact email service." },
      502,
    );
  }
}

async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) {
    return response;
  }

  const contentType =
    response.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return response;
  }

  const body = await response.clone().text();

  if (!isH3SwallowedErrorBody(body)) {
    return response;
  }

  console.error(
    consumeLastCapturedError() ??
    new Error(`h3 swallowed SSR error: ${body}`),
  );

  return new Response(renderErrorPage(), {
    status: 500,
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as {
      unhandled?: unknown;
      message?: unknown;
    };

    return (
      payload.unhandled === true &&
      payload.message === "HTTPError"
    );
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request): Promise<Response> {
    try {
      const url = new URL(request.url);
      const handler = await getServerEntry();
      const response = await handler.fetch(request);

      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);

      return new Response(renderErrorPage(), {
        status: 500,
        headers: {
          "content-type": "text/html; charset=utf-8",
        },
      });
    }
  },
};
