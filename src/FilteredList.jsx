import React, { useMemo, useState } from "react";
import List from "./List.jsx";

export default function FilteredList({ items = [] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredItems = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory = category === "All" || item.type === category;
      return matchesSearch && matchesCategory;
    });
  }, [items, search, category]);

  return (
    <section className="panel filtered-list">
      <h2>Produce Filter</h2>

      <div className="filters">
        <label>
          <span className="sr-only">Search produce</span>
          <input
            type="search"
            placeholder="Search produce..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label>
          <span className="sr-only">Filter by category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All">All categories</option>
            <option value="Fruit">Fruit</option>
            <option value="Vegetable">Vegetable</option>
          </select>
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        Showing {filteredItems.length} of {items.length} items
      </p>

      <List items={filteredItems} />
    </section>
  );
}
