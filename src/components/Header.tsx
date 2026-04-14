import { ShoppingCart, User, Search, LogOut, UserCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import heroBanner from "@/assets/hero-banner.jpg";
import logo from "@/assets/logo.png";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
}

const Header = ({ cartCount, onCartClick, searchTerm, onSearchChange }: HeaderProps) => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="relative">
      {/* Top Nav */}
      <div className="glassmorphism-card shadow-card sticky top-0 z-50 transition-all border-b border-border/40">
        <div className="container mx-auto flex items-center justify-between py-3 px-4 gap-4">
          <Link to="/" className="flex items-center gap-3 hover:scale-105 transition-transform shrink-0">
            <img src={logo} alt="TastyBites Logo" className="w-10 h-10 md:w-12 md:h-12 drop-shadow-md rounded-xl object-contain bg-white/5 p-1" />
            <h1 className="hidden md:block text-2xl font-extrabold font-display text-gradient-primary tracking-tight">
              TastyBites
            </h1>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative hidden sm:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-muted-foreground" />
            </div>
            <input
              type="text"
              placeholder="Search for delicious meals..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all backdrop-blur-md shadow-inner"
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link 
                  to="/profile"
                  className="flex items-center gap-2 bg-secondary/50 hover:bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-semibold text-sm transition-all shadow-sm border border-white/5"
                >
                  <UserCircle className="w-4 h-4 text-primary" />
                  <span className="hidden md:inline">Hi, {user?.firstName}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-red-500/10 text-muted-foreground hover:text-red-500 rounded-full transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link 
                to="/login"
                className="flex items-center gap-2 bg-secondary/50 hover:bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-semibold text-sm transition-all shadow-sm border border-white/5"
              >
                <User className="w-4 h-4" />
                <span className="hidden md:inline">Sign In</span>
              </Link>
            )}

            <button
              onClick={onCartClick}
              className="relative bg-gradient-primary text-primary-foreground rounded-full p-2.5 hover:shadow-[0_0_15px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 transition-all"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[10px] font-extrabold rounded-full w-5 h-5 flex items-center justify-center shadow-lg border-2 border-background animate-bounce-in">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        {/* Mobile Search - Visible only on very small screens */}
        <div className="sm:hidden px-4 pb-3">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-muted-foreground" />
              </div>
              <input
                type="text"
                placeholder="Search meals..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md"
              />
            </div>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative h-56 md:h-80 overflow-hidden">
        <img
          src={heroBanner}
          alt="Delicious food spread"
          className="w-full h-full object-cover"
          width={1920}
          height={640}
        />
        <div className="absolute inset-0 bg-gradient-hero flex items-center justify-center">
          <div className="text-center text-primary-foreground px-4 animate-slide-up">
            <h2 className="text-4xl md:text-6xl font-extrabold font-display mb-3 drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Craving Something<br/>Delicious?
            </h2>
            <p className="text-base md:text-xl opacity-90 font-medium max-w-lg mx-auto drop-shadow-md">
              Order your favorite meals from the best cuisines with ultra-fast delivery.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
