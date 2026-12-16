"use client";

export default function AddToCartButton({ dish }) {
  function handleAddToCart() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingItem = cart.find(
      (item) => String(item.id) === String(dish.id),
    );

    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map((item) =>
        String(item.id) === String(dish.id)
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      updatedCart = [...cart, { ...dish, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    window.dispatchEvent(new Event("cartUpdated"));

    alert(`${dish.name} added to cart!`);
  }

  return <button onClick={handleAddToCart}>Add to Cart</button>;
}
