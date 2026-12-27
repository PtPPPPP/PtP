"use client";

import type { ReactNode } from "react";
import { Search, X } from "lucide-react";

type FilterControlsProps<TCategory extends string> = {
  searchLabel: string;
  placeholder: string;
  query: string;
  onQueryChange: (value: string) => void;
  categoriesAriaLabel: string;
  categories: readonly TCategory[];
  category: TCategory;
  onCategoryChange: (value: TCategory) => void;
  className?: string;
  children?: ReactNode;
};

export function FilterControls<TCategory extends string>({
  searchLabel,
  placeholder,
  query,
  onQueryChange,
  categoriesAriaLabel,
  categories,
  category,
  onCategoryChange,
  className = "filter-panel",
  children,
}: FilterControlsProps<TCategory>) {
  return (
    <div className={className}>
      <div className="search-field">
        <label className="search-field__label">
          <span className="sr-only">{searchLabel}</span>
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && query) {
                event.preventDefault();
                onQueryChange("");
              }
            }}
            placeholder={placeholder}
          />
        </label>
        {query ? (
          <button
            type="button"
            className="search-field__clear"
            aria-label="清空搜索"
            onClick={() => onQueryChange("")}
          >
            <X size={15} aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <div
        className="category-filter"
        role="group"
        aria-label={categoriesAriaLabel}
      >
        {categories.map((item) => (
          <button
            className={category === item ? "is-active" : ""}
            type="button"
            aria-pressed={category === item}
            onClick={() => onCategoryChange(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
