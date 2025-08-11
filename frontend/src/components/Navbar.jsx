import { ShoppingCart, UserPlus, LogIn, LogOut, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";

const Navbar = () => {
  const { user, logout } = useUserStore();
  const isAdmin = user?.role === "admin";
  const { cart } = useCartStore();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-emerald-600/40 shadow-lg transition-all duration-300">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center max-w-screen-xl">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500 select-none"
          aria-label="Go to homepage"
        >
          E-Commerce
        </Link>

        {/* Navigation */}
        <nav className="flex items-center space-x-8">
          <Link
            to="/"
            className="relative text-gray-300 hover:text-emerald-400 font-semibold transition duration-300 ease-in-out after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-emerald-400 hover:after:w-full after:transition-all after:duration-300"
          >
            Home
          </Link>

          {user && (
            <Link
              to="/cart"
              className="relative flex items-center text-gray-300 hover:text-emerald-400 transition duration-300 ease-in-out"
              aria-label="View shopping cart"
            >
              <ShoppingCart size={22} className="mr-1" />
              <span className="hidden sm:inline font-semibold">Cart</span>
              {cart.length > 0 && (
                <span
                  className="absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white shadow-lg animate-pulse select-none"
                  aria-live="polite"
                >
                  {cart.length}
                </span>
              )}
            </Link>
          )}

          {isAdmin && (
            <Link
              to="/secret-dashboard"
              className="flex items-center rounded-md bg-gradient-to-r from-emerald-600 to-green-500 px-3 py-1 font-medium text-white shadow-md transition duration-300 hover:from-emerald-500 hover:to-green-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              aria-label="Admin dashboard"
            >
              <Lock size={18} className="mr-1" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
          )}

          {user ? (
            <button
              onClick={logout}
              className="flex items-center rounded-md bg-gray-800 px-4 py-2 text-white font-semibold shadow-md transition duration-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              aria-label="Log out"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline ml-2">Log Out</span>
            </button>
          ) : (
            <>
              <Link
                to="/signup"
                className="flex items-center rounded-md bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-2 font-semibold text-white shadow-md transition duration-300 hover:from-emerald-500 hover:to-green-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                aria-label="Sign up"
              >
                <UserPlus size={18} className="mr-2" />
                Sign Up
              </Link>
              <Link
                to="/login"
                className="flex items-center rounded-md bg-gray-800 px-4 py-2 font-semibold text-white shadow-md transition duration-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                aria-label="Log in"
              >
                <LogIn size={18} className="mr-2" />
                Login
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
