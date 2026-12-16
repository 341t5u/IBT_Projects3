import Link from "next/link";
import { getDishes } from "@/lib/data";

export default async function MenuPage() {
  const dishes = await getDishes();

  return (
    <main>
      <h1>Our Menu</h1>

      <div className="dish-grid">
        {dishes.map((dish) => (
          <article className="dish-card" key={dish.id}>
            <h2>{dish.name}</h2>
            <p>{dish.description}</p>
            <h3>{dish.price} ETB</h3>

            <Link href={`/menu/${dish.id}`}>View Details</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
