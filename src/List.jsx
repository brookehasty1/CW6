import React from "react";

export default function List({ items }) {
  if (!items || items.length === 0) {
    return <p className="empty-state">No produce found.</p>;
  }

  return (
    <ul className="produce-list">
      {items.map((item) => (
        <li key={`${item.name}-${item.type}`}>
          <span>{item.name}</span>
          <span className="produce-type">{item.type}</span>
        </li>
      ))}
    </ul>
  );
}
