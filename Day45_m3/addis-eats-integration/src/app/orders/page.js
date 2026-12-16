import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function OrdersPage() {
  const user = await getSession();

  if (!user) {
    redirect("/signin?next=/orders");
  }

  const orders = await getOrdersFor(user.id);

  return (
    <main>
      <h1>My Orders</h1>

      {orders.map((order) => (
        <article key={order.id}>
          <p>Order: {order.id}</p>
          <p>Status: {order.status}</p>
        </article>
      ))}
    </main>
  );
}
