
export interface OrderInput {
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: "cod" | "online";
  transactionId?: string | null;
  paymentProof?: File | null;
  items: {
    productId: string;
    quantity: number;
    unitPrice: number;
  }[];
  total: number;
}

export interface OrderConfirmation {
  orderNumber: string;
}
