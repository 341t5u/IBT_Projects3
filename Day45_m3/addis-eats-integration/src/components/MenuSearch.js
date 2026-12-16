"use client";

import { useState } from "react";
import useSWR from "swr";
import { useDebounce } from "@/app/menu/useDebounce";

const fetcher = (url) => fetch(url).then((response) => response.json());

export default function MenuSearch() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading } = useSWR(
    debouncedSearch
      ? `/api/dishes?q=${encodeURIComponent(debouncedSearch)}`
      : null,
    fetcher,
    {
      keepPreviousData: true,
    },
  );

  return (
    <section>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search dishes..."
      />

      {isLoading && <p>Searching...</p>}

      {data?.map((dish) => (
        <article key={dish.id}>
          <h3>{dish.name}</h3>
          <p>{dish.price} ETB</p>
        </article>
      ))}
    </section>
  );
}
