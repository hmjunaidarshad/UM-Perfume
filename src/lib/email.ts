
interface OrderEmailData {
    orderNumber: string;
    customer: {
        name: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        postalCode: string;
        country: string;
    };
    items: {
        product: {
            name: string;
            price: number;
        };
        quantity: number;
    }[];
    total: number;
    paymentMethod: "cod" | "online";
    transactionId?: string | null;
    paymentProof?: File | null;
}

const EMAIL_API_URL = import.meta.env["VITE_EMAIL_API_URL"] as
    | string
    | undefined;

export async function sendOrderEmails(order: OrderEmailData): Promise<void> {
    if (!EMAIL_API_URL) {
        throw new Error("Email API URL is not configured.");
    }

    const formData = new FormData();

    formData.append("orderNumber", order.orderNumber);
    formData.append("customer", JSON.stringify(order.customer));
    formData.append("items", JSON.stringify(order.items));
    formData.append("total", String(order.total));
    formData.append("paymentMethod", order.paymentMethod);
    formData.append(
        "transactionId",
        order.paymentMethod === "online" ? order.transactionId ?? "" : "",
    );

    if (order.paymentMethod === "online" && order.paymentProof) {
        formData.append("paymentProof", order.paymentProof);
    }

    const response = await fetch(`${EMAIL_API_URL}/send-order-emails`, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        throw new Error("Unable to send order emails.");
    }
}
