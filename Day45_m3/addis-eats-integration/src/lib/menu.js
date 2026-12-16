export const dishes = [
  {
    id: "1",
    name: "Special Kitfo",
    description: "Seasoned minced beef served with ayib and greens.",
    price: 450,
    category: "Traditional",
    image: "",
  },
  {
    id: "2",
    name: "Doro Wat",
    description: "Slow-cooked chicken stew with berbere and egg.",
    price: 380,
    category: "Traditional",
    image: "",
  },
  {
    id: "3",
    name: "Tibs",
    description: "Sautéed beef with onion, tomato and rosemary.",
    price: 420,
    category: "Traditional",
    image: "",
  },
  {
    id: "4",
    name: "Veggie Pasta",
    description: "Pasta tossed with fresh vegetables and herbs.",
    price: 290,
    category: "Pasta",
    image: "",
  },
  {
    id: "5",
    name: "Chicken Sandwich",
    description: "Grilled chicken, lettuce and house sauce.",
    price: 260,
    category: "Quick Bites",
    image: "",
  },
  {
    id: "6",
    name: "Fresh Avocado Juice",
    description: "Freshly blended avocado juice.",
    price: 150,
    category: "Drinks",
    image: "",
  },
];

export function getDish(id) {
  return dishes.find((dish) => dish.id === String(id)) ?? null;
}
