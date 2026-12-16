import { NextResponse } from "next/server";
import { dishes } from "@/lib/menu";
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").toLowerCase();
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const filtered = dishes.filter((dish) =>
    `${dish.name} ${dish.description} ${dish.category}`
      .toLowerCase()
      .includes(q),
  );
  const pageSize = 4;
  return NextResponse.json({
    items: filtered.slice((page - 1) * pageSize, page * pageSize),
    total: filtered.length,
    page,
    pages: Math.max(1, Math.ceil(filtered.length / pageSize)),
  });
}
