"use client";
import { useEffect, useState } from "react";
import { placeOrder } from "@/app/actions";
export default function CheckoutClient() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  useEffect(
    () => setItems(JSON.parse(localStorage.getItem("cart") || "[]")),
    [],
  );
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  async function submit() {
    setError("");
    try {
      localStorage.removeItem("cart");
      await placeOrder(items);
    } catch (e) {
      setError(e.message || "Could not place order.");
    }
  }
  if (!items.length)
    return (
      <p className="notice">Your cart is empty. Add a dish before checkout.</p>
    );
  return (
    <section className="card">
      <h2>Order summary</h2>
      {items.map((item) => (
        <p key={item.id}>
          {item.name} × {item.quantity} — {item.price * item.quantity} ETB
        </p>
      ))}
      <h3>Total: {total} ETB</h3>
      {error && <p className="notice">{error}</p>}
      <button onClick={submit}>Place order</button>
    </section>
  );
}
