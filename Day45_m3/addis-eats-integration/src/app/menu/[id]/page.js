import { notFound } from "next/navigation";
import { getDish } from "@/lib/menu";
import AddToCartButton from "@/components/AddToCartButton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const dish = getDish(id);
  return {
    title: dish ? dish.name : "Dish not found",
    description: dish?.description ?? "Dish details.",
  };
}
export default async function DishPage({ params }) {
  const { id } = await params;
  const dish = getDish(id);
  if (!dish) notFound();
  return (
    <main>
      <p className="muted">{dish.category}</p>
      <h1>{dish.name}</h1>
      <p>{dish.description}</p>
      <p className="price">{dish.price} ETB</p>
      <AddToCartButton dish={dish} />
      <p className="actions">
        <a href="/menu">← Back to menu</a>
      </p>
    </main>
  );
}
