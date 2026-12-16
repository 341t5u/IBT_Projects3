// Demo-only in-memory order store. Orders reset when the server restarts.
// Replace this module with the existing course API when it is available.
const orders = [];
let nextId = 1001;

export function createOrder(user, items) {
  const order = {
    id: String(nextId++),
    userId: user.id,
    customerName: user.name,
    items: items.map((item) => ({ ...item })),
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    status: "Received",
    createdAt: new Date().toISOString(),
  };
  orders.unshift(order);
  return order;
}
export function getOrdersFor(userId) {
  return orders.filter((order) => order.userId === userId);
}
export function getOrderForUser(orderId, userId) {
  return (
    orders.find(
      (order) => order.id === String(orderId) && order.userId === userId,
    ) ?? null
  );
}
export function getAllOrders() {
  return orders;
}
export function updateOrderStatus(orderId, status) {
  const order = orders.find((item) => item.id === String(orderId));
  if (!order) return null;
  order.status = status;
  return order;
}
