import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getAllOrders } from "@/lib/orders";
import KitchenOrders from "@/components/KitchenOrders";
export const metadata = { title: "Kitchen dashboard" };
export default async function KitchenPage() {
  const user = await getSession();
  if (!user) redirect("/signin?next=/kitchen");
  if (user.role !== "staff")
    return (
      <main>
        <h1>Not allowed</h1>
        <p>This page is for staff members only.</p>
      </main>
    );
  return (
    <main>
      <h1>Kitchen dashboard</h1>
      <KitchenOrders orders={getAllOrders()} />
    </main>
  );
}
