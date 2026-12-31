
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    const jsonResponse = (data, status = 200) =>
      Response.json(data, {
        status,
        headers: corsHeaders,
      });

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }

    if (request.method !== "POST") {
      return jsonResponse(
        { success: false, error: "Method not allowed." },
        405
      );
    }

    if (!env.GOOGLE_APPS_SCRIPT_URL || !env.EMAIL_API_TOKEN) {
      return jsonResponse(
        { success: false, error: "Email service is not configured." },
        503
      );
    }

    try {
      const form = await request.formData();

      const orderNumber = form.get("orderNumber");
      const customerValue = form.get("customer");
      const itemsValue = form.get("items");
      const totalValue = form.get("total");
      const paymentMethod = form.get("paymentMethod");
      const transactionId = form.get("transactionId") || "";

      if (
        typeof orderNumber !== "string" ||
        !orderNumber.trim() ||
        typeof customerValue !== "string" ||
        typeof itemsValue !== "string"
      ) {
        return jsonResponse(
          { success: false, error: "Required order details are missing." },
          400
        );
      }

      let customer;
      let items;

      try {
        customer = JSON.parse(customerValue);
        items = JSON.parse(itemsValue);
      } catch {
        return jsonResponse(
          { success: false, error: "Invalid customer or items data." },
          400
        );
      }

      const total = Number(totalValue);

      if (
        !customer ||
        !customer.name ||
        !customer.email ||
        !Array.isArray(items) ||
        items.length === 0
      ) {
        return jsonResponse(
          { success: false, error: "Required customer or item details are missing." },
          400
        );
      }

      if (
        !items.every(
          (item) =>
            item &&
            typeof item.productId === "string" &&
            Number.isFinite(Number(item.quantity)) &&
            Number(item.quantity) > 0 &&
            Number.isFinite(Number(item.unitPrice)) &&
            Number(item.unitPrice) >= 0
        )
      ) {
        return jsonResponse(
          { success: false, error: "Invalid order items." },
          400
        );
      }

      if (!["cod", "online"].includes(paymentMethod)) {
        return jsonResponse(
          { success: false, error: "Invalid payment method." },
          400
        );
      }

      if (!Number.isFinite(total) || total <= 0) {
        return jsonResponse(
          { success: false, error: "Invalid order total." },
          400
        );
      }

      let paymentProof = null;

      if (paymentMethod === "online") {
        const file = form.get("paymentProof");

        if (
          !(file instanceof File) ||
          file.size === 0 ||
          file.size > 5 * 1024 * 1024
        ) {
          return jsonResponse(
            {
              success: false,
              error: "A valid payment screenshot up to 5MB is required.",
            },
            400
          );
        }

        if (
          !["image/jpeg", "image/png", "image/webp"].includes(file.type)
        ) {
          return jsonResponse(
            {
              success: false,
              error: "Payment screenshot must be JPG, PNG or WEBP.",
            },
            400
          );
        }

        const bytes = new Uint8Array(await file.arrayBuffer());
        let binary = "";

        for (let i = 0; i < bytes.length; i += 0x8000) {
          binary += String.fromCharCode(
            ...bytes.subarray(i, i + 0x8000)
          );
        }

        paymentProof = {
          name: file.name,
          mimeType: file.type,
          data: btoa(binary),
        };
      }

      const appsScriptResponse = await fetch(
        env.GOOGLE_APPS_SCRIPT_URL,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token: env.EMAIL_API_TOKEN,
            order: {
              orderNumber,
              customer,
              items,
              total,
              paymentMethod,
              transactionId,
              paymentProof,
            },
          }),
        }
      );

      const responseText = await appsScriptResponse.text();

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        result = {
          success: false,
          error: "Invalid response from Google Apps Script.",
        };
      }

      if (!appsScriptResponse.ok || !result?.success) {
        console.error("GOOGLE APPS SCRIPT ERROR:", responseText);

        return jsonResponse(
          {
            success: false,
            error: result?.error || "Email service failed.",
          },
          502
        );
      }

      return jsonResponse({
        success: true,
        message: "Order emails sent successfully.",
      });
    } catch (error) {
      console.error("ORDER EMAIL ERROR:", error);

      return jsonResponse(
        {
          success: false,
          error:
            error instanceof Error
              ? error.message
              : "Unexpected email service error.",
        },
        500
      );
    }
  },
};
