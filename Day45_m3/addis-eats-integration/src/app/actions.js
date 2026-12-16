"use server";
import { redirect } from "next/navigation";
import { createSession, destroySession, getSession } from "@/lib/session";
import { createOrder } from "@/lib/orders";
import { revalidatePath } from "next/cache";

const accounts = [
  {
    id: "customer-1",
    name: "Demo Customer",
    username: "customer",
    password: "customer123",
    role: "customer",
  },
  {
    id: "staff-1",
    name: "Demo Staff",
    username: "staff",
    password: "staff123",
    role: "staff",
  },
];

function safeNext(value) {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\\\")
  )
    return "/";
  return value;
}
export async function signIn(username, password, nextPath = "/") {
  const account = accounts.find(
    (item) => item.username === username && item.password === password,
  );
  if (!account) return { error: "Incorrect username or password." };
  await createSession({
    id: account.id,
    name: account.name,
    role: account.role,
  });
  redirect(safeNext(nextPath));
}
export async function signOut() {
  await destroySession();
  redirect("/");
}
export async function placeOrder(items) {
  const user = await getSession();
  if (!user) redirect("/signin?next=/checkout");
  if (!Array.isArray(items) || items.length === 0)
    throw new Error("Your cart is empty.");
  const safeItems = items.map((item) => ({
    id: String(item.id),
    name: String(item.name),
    price: Number(item.price),
    quantity: Math.max(1, Number(item.quantity) || 1),
  }));
  if (safeItems.some((item) => !Number.isFinite(item.price) || item.price < 0))
    throw new Error("Invalid cart item.");
  const order = createOrder(user, safeItems);
  revalidatePath("/orders");
  redirect(`/orders/${order.id}`);
}
export async function updateStatus(orderId, status) {
  const user = await getSession();
  if (!user || user.role !== "staff") throw new Error("Not authorized.");
  const { updateOrderStatus } = await import("@/lib/orders");
  const allowed = ["Received", "Preparing", "Ready", "Completed", "Cancelled"];
  if (!allowed.includes(status)) throw new Error("Invalid status.");
  updateOrderStatus(orderId, status);
  revalidatePath("/kitchen");
  revalidatePath(`/orders/${orderId}`);
}
