import { useState, useMemo, useCallback } from "react";
import Header from "@/components/Header";
import CategoryFilter from "@/components/CategoryFilter";
import FoodCard from "@/components/FoodCard";
import Cart, { type CartItem } from "@/components/Cart";
import { foodItems, type Category } from "@/data/foodItems";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const filteredItems = useMemo(() => {
    return foodItems.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const addToCart = useCallback((id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if (next[id] > 1) {
        next[id]--;
      } else {
        delete next[id];
      }
      return next;
    });
  }, []);

  const cartItems: CartItem[] = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, quantity]) => {
          const item = foodItems.find((f) => f.id === id);
          return item ? { item, quantity } : null;
        })
        .filter(Boolean) as CartItem[],
    [cart]
  );

  const cartCount = useMemo(
    () => Object.values(cart).reduce((s, q) => s + q, 0),
    [cart]
  );

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setCartOpen(true)} 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main className="container mx-auto px-4 py-6">
        {/* Category Filter */}
        <section className="mb-6">
          <h3 className="text-lg font-bold font-display text-foreground mb-3">
            What are you craving?
          </h3>
          <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
        </section>

        {/* Food Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold font-display text-foreground">
              {searchTerm 
                ? `Results for "${searchTerm}"` 
                : (selectedCategory === "All" ? "All Dishes" : selectedCategory)}
            </h3>
            <span className="text-sm text-muted-foreground">
              {filteredItems.length} items
            </span>
          </div>
          
          {filteredItems.length === 0 ? (
            <div className="py-20 text-center glassmorphism-card rounded-2xl">
              <p className="text-xl font-semibold text-muted-foreground mb-2">No dishes found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or category filter</p>
              <button 
                onClick={() => {setSearchTerm(""); setSelectedCategory("All");}}
                className="mt-4 text-primary font-bold underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  quantity={cart[item.id] || 0}
                  onAdd={() => addToCart(item.id)}
                  onRemove={() => removeFromCart(item.id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-12 py-10">
        <div className="container mx-auto px-4 text-center">
          <p className="font-extrabold text-2xl font-display text-gradient-primary mb-2">🍽️ TastyBites</p>
          <p className="text-muted-foreground text-sm max-w-sm mx-auto">
            Delivering happiness and flavor to your doorstep, one meal at a time.
          </p>
          <div className="mt-6 flex justify-center gap-6 text-muted-foreground text-sm font-medium">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">About Us</a>
          </div>
        </div>
      </footer>

      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onAdd={addToCart}
        onRemove={removeFromCart}
      />
    </div>
  );
};

export default Index;
