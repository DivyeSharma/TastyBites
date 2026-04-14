import { Plus, Minus } from "lucide-react";
import type { FoodItem } from "@/data/foodItems";

interface FoodCardProps {
  item: FoodItem;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

const FoodCard = ({ item, quantity, onAdd, onRemove }: FoodCardProps) => {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 animate-slide-up flex flex-col">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          width={512}
          height={512}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        {/* Veg/Non-veg badge */}
        <span
          className={`absolute top-2 left-2 w-5 h-5 rounded-sm border-2 flex items-center justify-center ${
            item.isVeg ? "border-success" : "border-primary"
          }`}
        >
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              item.isVeg ? "bg-success" : "bg-primary"
            }`}
          />
        </span>
      </div>

      {/* Content */}
      <div className="p-3.5 flex flex-col flex-1">
        <h3 className="font-bold text-foreground text-base leading-tight mb-1 font-display">
          {item.name}
        </h3>
        <p className="text-muted-foreground text-xs leading-relaxed mb-3 flex-1">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-extrabold text-foreground font-display">
            ₹{item.price}
          </span>

          {quantity === 0 ? (
            <button
              onClick={onAdd}
              className="bg-primary text-primary-foreground px-5 py-1.5 rounded-lg font-bold text-sm hover:opacity-90 transition-all active:scale-95"
            >
              ADD
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-primary rounded-lg">
              <button
                onClick={onRemove}
                className="text-primary-foreground p-1.5 hover:opacity-80 transition-opacity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-primary-foreground font-bold text-sm min-w-[1.25rem] text-center">
                {quantity}
              </span>
              <button
                onClick={onAdd}
                className="text-primary-foreground p-1.5 hover:opacity-80 transition-opacity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
