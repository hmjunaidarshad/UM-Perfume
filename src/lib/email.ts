
import type { OrderInput } from "@/data/types";

const EMAIL_API_URL = import.meta.env.VITE_EMAIL_API_URL;

type OrderEmailInput = OrderInput & {
    orderNumber: string;
};

export async function sendOrderEmails(order: OrderEmailInput): Promise<void> {
    if (!EMAIL_API_URL) {
        throw new Error("Email API URL is not configured.");
    }

    if (!order.orderNumber) {
        throw new Error("Order number is missing.");
    }

    const form = new FormData();

    form.append("orderNumber", order.orderNumber);
    form.append("customer", JSON.stringify(order.customer));
    form.append("items", JSON.stringify(order.items));
    form.append("total", String(order.total));
    form.append("paymentMethod", order.paymentMethod);
    form.append("transactionId", order.transactionId ?? "");

    if (order.paymentMethod === "online") {
        if (!order.paymentProof) {
            throw new Error("Payment screenshot is required.");
        }

        form.append("paymentProof", order.paymentProof);
    }

    const response = await fetch(EMAIL_API_URL, {
        method: "POST",
        body: form,
    });

    const result = await response.json().catch(() => null);

    if (!response.ok || !result?.success) {
        throw new Error(
            result?.error || `Email service failed (${response.status}).`
        );
    }
}
