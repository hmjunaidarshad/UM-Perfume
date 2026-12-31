const url = "https://um-perfume-email.um-perfume.workers.dev";

const customer = {
  name: "Test Customer",
  email: "hmjunaidarshad@gmail.com",
  phone: "03001234567",
  address: "Test Address",
  city: "Karachi",
  postalCode: "75500",
  country: "Pakistan"
};

const items = [
  {
    productId: "TEST-PRODUCT",
    quantity: 1,
    unitPrice: 100
  }
];

const form = new FormData();

form.append("orderNumber", "TEST-20261229");
form.append("customer", JSON.stringify(customer));
form.append("items", JSON.stringify(items));
form.append("total", "100");
form.append("paymentMethod", "cod");
form.append("transactionId", "");

const response = await fetch(url, {
  method: "POST",
  body: form
});

console.log("HTTP STATUS:", response.status);
console.log("RESPONSE:", await response.text());

