const dishes = [
  {
    id: "1",
    name: "Ethiopian Kitfo",
    description: "Traditional Ethiopian minced beef dish.",
    price: 450,
  },
  {
    id: "2",
    name: "Doro Wat",
    description: "Traditional Ethiopian spicy chicken stew.",
    price: 550,
  },
  {
    id: "3",
    name: "Special Tibs",
    description: "Delicious Ethiopian sautéed beef.",
    price: 400,
  },
  {
    id: "4",
    name: "Shiro",
    description: "Traditional Ethiopian chickpea stew.",
    price: 180,
  },
];

export async function getDishes() {
  return dishes;
}
