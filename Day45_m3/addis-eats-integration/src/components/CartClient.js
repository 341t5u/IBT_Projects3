"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CartClient() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    function loadCart() {
      const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");

      setCart(savedCart);
    }

    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  function saveCart(updatedCart) {
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
  }

  function increaseQuantity(id) {
    const updatedCart = cart.map((item) =>
      String(item.id) === String(id)
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );

    saveCart(updatedCart);
  }

  function decreaseQuantity(id) {
    const updatedCart = cart
      .map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      )
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  }

  function removeItem(id) {
    const updatedCart = cart.filter((item) => String(item.id) !== String(id));

    saveCart(updatedCart);
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section>
      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link href="/menu">Browse Menu</Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <article className="card" key={item.id}>
              <h3>{item.name}</h3>

              <p>{item.price} ETB</p>

              <button onClick={() => decreaseQuantity(item.id)}>-</button>

              <span> {item.quantity} </span>

              <button onClick={() => increaseQuantity(item.id)}>+</button>

              <button onClick={() => removeItem(item.id)}>Remove</button>

              <p>Subtotal: {item.price * item.quantity} ETB</p>
            </article>
          ))}

          <h2>Total: {total} ETB</h2>

          <Link href="/checkout">Continue to Checkout</Link>
        </>
      )}
    </section>
  );
}
