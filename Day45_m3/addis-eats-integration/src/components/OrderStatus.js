"use client";
import useSWR from "swr";
const fetcher = (url) =>
  fetch(url).then((response) => {
    if (!response.ok) throw new Error("Could not refresh order status");
    return response.json();
  });
export default function OrderStatus({ orderId, initialOrder }) {
  const { data, error } = useSWR(`/api/orders/${orderId}/status`, fetcher, {
    refreshInterval: 5000,
    fallbackData: initialOrder,
  });
  return (
    <section className="notice">
      <strong>Current status: {data?.status || initialOrder.status}</strong>
      <p>
        {error
          ? "Live update unavailable; showing last known status."
          : "This status refreshes approximately every 5 seconds."}
      </p>
    </section>
  );
}
