import { categories, categoryEmojis, type Category } from "@/data/foodItems";

interface CategoryFilterProps {
  selected: Category | "All";
  onSelect: (category: Category | "All") => void;
}

const CategoryFilter = ({ selected, onSelect }: CategoryFilterProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide px-1">
      <button
        onClick={() => onSelect("All")}
        className={`flex-shrink-0 px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
          selected === "All"
            ? "bg-primary text-primary-foreground shadow-md scale-105"
            : "bg-card text-foreground shadow-card hover:shadow-card-hover hover:scale-105"
        }`}
      >
        🍽️ All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`flex-shrink-0 px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 whitespace-nowrap ${
            selected === cat
              ? "bg-primary text-primary-foreground shadow-md scale-105"
              : "bg-card text-foreground shadow-card hover:shadow-card-hover hover:scale-105"
          }`}
        >
          {categoryEmojis[cat]} {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
