import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getOrderForUser } from "@/lib/orders";
import OrderStatus from "@/components/OrderStatus";
export async function generateMetadata() {
  return { title: "Order details" };
}
export default async function OrderDetailsPage({ params }) {
  const user = await getSession();
  if (!user) redirect("/signin?next=/orders");
  const { id } = await params;
  const order = getOrderForUser(id, user.id);
  if (!order) notFound();
  return (
    <main>
      <h1>Order #{order.id}</h1>
      <OrderStatus orderId={order.id} initialOrder={order} />
      <h2>Items</h2>
      {order.items.map((item) => (
        <p key={item.id}>
          {item.name} × {item.quantity}
        </p>
      ))}
      <h3>Total: {order.total} ETB</h3>
    </main>
  );
}
