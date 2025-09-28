import React from "react";

const CategoryFilter = ({ selected, setSelected }) => {
  const cats = ["", "Work", "Personal", "Shopping"];
  return (
    <select
      className="category-filter"
      value={selected}
      onChange={(e) => setSelected(e.target.value)}
    >
      <option value="">All categories</option>
      {cats
        .filter(Boolean)
        .map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
    </select>
  );
};

export default CategoryFilter;
