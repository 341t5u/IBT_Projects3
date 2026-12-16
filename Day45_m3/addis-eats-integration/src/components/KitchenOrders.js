"use client";
import { updateStatus } from "@/app/actions";
const statuses = ["Received", "Preparing", "Ready", "Completed", "Cancelled"];
export default function KitchenOrders({ orders }) {
  if (!orders.length)
    return (
      <p className="notice">
        No orders have been placed during this server session.
      </p>
    );
  return (
    <div className="grid">
      {orders.map((order) => (
        <article className="card" key={order.id}>
          <h2>Order #{order.id}</h2>
          <p>
            {order.customerName} · {order.total} ETB
          </p>
          <p>Current: {order.status}</p>
          <div className="stack">
            {statuses.map((status) => (
              <button
                key={status}
                disabled={status === order.status}
                onClick={() => updateStatus(order.id, status)}
              >
                {status}
              </button>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
