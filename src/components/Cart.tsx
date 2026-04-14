import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import type { FoodItem } from "@/data/foodItems";
import { toast } from "sonner";

export interface CartItem {
  item: FoodItem;
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
}

const Cart = ({ isOpen, onClose, cartItems, onAdd, onRemove }: CartProps) => {
  const total = cartItems.reduce(
    (sum, ci) => sum + ci.item.price * ci.quantity,
    0
  );

  const handlePlaceOrder = () => {
    toast.success("🎉 Order placed successfully!", {
      description: `Your order of ₹${total} will be delivered soon.`,
      duration: 4000,
    });
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-card z-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-bold font-display text-foreground flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            Your Cart
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <ShoppingBag className="w-16 h-16 mb-4 opacity-30" />
              <p className="text-lg font-semibold">Your cart is empty</p>
              <p className="text-sm">Add some delicious items!</p>
            </div>
          ) : (
            cartItems.map((ci) => (
              <div
                key={ci.item.id}
                className="flex items-center gap-3 bg-background rounded-lg p-3"
              >
                <img
                  src={ci.item.image}
                  alt={ci.item.name}
                  className="w-14 h-14 rounded-md object-cover"
                  loading="lazy"
                  width={56}
                  height={56}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm truncate">
                    {ci.item.name}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    ₹{ci.item.price} each
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onRemove(ci.item.id)}
                    className="p-1 rounded-md bg-muted hover:bg-border transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-bold min-w-[1.25rem] text-center">
                    {ci.quantity}
                  </span>
                  <button
                    onClick={() => onAdd(ci.item.id)}
                    className="p-1 rounded-md bg-muted hover:bg-border transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="font-bold text-sm text-foreground min-w-[3.5rem] text-right">
                  ₹{ci.item.price * ci.quantity}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-border space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground font-medium">Total</span>
              <span className="text-xl font-extrabold font-display text-foreground">
                ₹{total}
              </span>
            </div>
            <button
              onClick={handlePlaceOrder}
              className="w-full bg-gradient-primary text-primary-foreground py-3 rounded-lg font-bold text-base hover:opacity-90 transition-opacity active:scale-[0.98]"
            >
              Place Order · ₹{total}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
