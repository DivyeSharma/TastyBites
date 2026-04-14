import butterChicken from "@/assets/food/butter-chicken.jpg";
import biryani from "@/assets/food/biryani.jpg";
import palakPaneer from "@/assets/food/palak-paneer.jpg";
import masalaDosa from "@/assets/food/masala-dosa.jpg";
import kungPaoChicken from "@/assets/food/kung-pao-chicken.jpg";
import friedRice from "@/assets/food/fried-rice.jpg";
import springRolls from "@/assets/food/spring-rolls.jpg";
import szechuanNoodles from "@/assets/food/szechuan-noodles.jpg";
import cheeseburger from "@/assets/food/cheeseburger.jpg";
import pizza from "@/assets/food/pizza.jpg";
import chickenWings from "@/assets/food/chicken-wings.jpg";
import frenchFries from "@/assets/food/french-fries.jpg";
import mangoLassi from "@/assets/food/mango-lassi.jpg";
import icedCoffee from "@/assets/food/iced-coffee.jpg";
import smoothie from "@/assets/food/smoothie.jpg";
import masalaChai from "@/assets/food/masala-chai.jpg";
import chocolateLavaCake from "@/assets/food/chocolate-lava-cake.jpg";
import gulabJamun from "@/assets/food/gulab-jamun.jpg";
import tiramisu from "@/assets/food/tiramisu.jpg";
import iceCreamSundae from "@/assets/food/ice-cream-sundae.jpg";

export type Category = "Indian Food" | "Chinese Food" | "Fast Food" | "Beverages" | "Desserts";

export interface FoodItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: Category;
  isVeg: boolean;
}

export const categories: Category[] = [
  "Indian Food",
  "Chinese Food",
  "Fast Food",
  "Beverages",
  "Desserts",
];

export const categoryEmojis: Record<Category, string> = {
  "Indian Food": "🍛",
  "Chinese Food": "🥡",
  "Fast Food": "🍔",
  "Beverages": "🥤",
  "Desserts": "🍰",
};

export const foodItems: FoodItem[] = [
  // Indian Food
  { id: "ind-1", name: "Butter Chicken", price: 320, description: "Creamy tomato-based chicken curry with aromatic spices and butter", image: butterChicken, category: "Indian Food", isVeg: false },
  { id: "ind-2", name: "Hyderabadi Biryani", price: 280, description: "Fragrant basmati rice layered with spiced meat and saffron", image: biryani, category: "Indian Food", isVeg: false },
  { id: "ind-3", name: "Palak Paneer", price: 240, description: "Cottage cheese cubes in a rich, creamy spinach gravy", image: palakPaneer, category: "Indian Food", isVeg: true },
  { id: "ind-4", name: "Masala Dosa", price: 150, description: "Crispy South Indian crepe filled with spiced potato filling", image: masalaDosa, category: "Indian Food", isVeg: true },

  // Chinese Food
  { id: "chn-1", name: "Kung Pao Chicken", price: 290, description: "Stir-fried chicken with peanuts, vegetables, and chili peppers", image: kungPaoChicken, category: "Chinese Food", isVeg: false },
  { id: "chn-2", name: "Veg Fried Rice", price: 180, description: "Wok-tossed rice with fresh vegetables and egg", image: friedRice, category: "Chinese Food", isVeg: true },
  { id: "chn-3", name: "Spring Rolls", price: 160, description: "Crispy golden rolls stuffed with seasoned vegetables", image: springRolls, category: "Chinese Food", isVeg: true },
  { id: "chn-4", name: "Szechuan Noodles", price: 220, description: "Spicy hand-pulled noodles with Szechuan chili oil", image: szechuanNoodles, category: "Chinese Food", isVeg: true },

  // Fast Food
  { id: "ff-1", name: "Classic Cheeseburger", price: 199, description: "Juicy beef patty with cheddar, lettuce, and tomato", image: cheeseburger, category: "Fast Food", isVeg: false },
  { id: "ff-2", name: "Pepperoni Pizza", price: 349, description: "Thin-crust pizza loaded with pepperoni and mozzarella", image: pizza, category: "Fast Food", isVeg: false },
  { id: "ff-3", name: "Crispy Chicken Wings", price: 259, description: "Golden fried wings tossed in signature hot sauce", image: chickenWings, category: "Fast Food", isVeg: false },
  { id: "ff-4", name: "French Fries", price: 120, description: "Perfectly crispy golden fries with seasoning", image: frenchFries, category: "Fast Food", isVeg: true },

  // Beverages
  { id: "bev-1", name: "Mango Lassi", price: 99, description: "Chilled yogurt drink blended with fresh mango pulp", image: mangoLassi, category: "Beverages", isVeg: true },
  { id: "bev-2", name: "Iced Coffee Latte", price: 149, description: "Cold brew coffee with creamy milk over ice", image: icedCoffee, category: "Beverages", isVeg: true },
  { id: "bev-3", name: "Berry Smoothie", price: 129, description: "Fresh mixed berries blended with yogurt and honey", image: smoothie, category: "Beverages", isVeg: true },
  { id: "bev-4", name: "Masala Chai", price: 49, description: "Traditional Indian spiced tea with cardamom and ginger", image: masalaChai, category: "Beverages", isVeg: true },

  // Desserts
  { id: "des-1", name: "Chocolate Lava Cake", price: 199, description: "Warm chocolate cake with molten center and vanilla ice cream", image: chocolateLavaCake, category: "Desserts", isVeg: true },
  { id: "des-2", name: "Gulab Jamun", price: 99, description: "Soft milk-solid dumplings soaked in cardamom sugar syrup", image: gulabJamun, category: "Desserts", isVeg: true },
  { id: "des-3", name: "Tiramisu", price: 249, description: "Italian layered dessert with coffee-soaked ladyfingers and mascarpone", image: tiramisu, category: "Desserts", isVeg: true },
  { id: "des-4", name: "Ice Cream Sundae", price: 179, description: "Vanilla ice cream with chocolate sauce, whipped cream, and cherry", image: iceCreamSundae, category: "Desserts", isVeg: true },
];
