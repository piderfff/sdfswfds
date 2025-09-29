import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <>
      {/* Top banner */}
      <div className="bg-black text-center py-2">
        <div className="max-w-[1400px] mx-auto px-4">
        </div>
      </div>

      {/* Main header */}
      <header className="bg-background sticky top-0 z-[999999] shadow-lg">
        <div className="max-w-[1400px] mx-auto px-4 py-2">
          <div className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-4 items-center">
            {/* Navigation */}
            <nav className="col-span-1 justify-self-start">
              <div className="flex items-center space-x-2 md:space-x-8 ml-1 md:ml-2">
                <Link
                  to="/"
                  className="font-oswald font-semibold uppercase text-black hover:text-gray-600 border-b border-black text-sm md:text-base"
                >
                  Home
                </Link>
                <Link
                  to="/shop"
                  className="font-oswald font-semibold uppercase text-black hover:text-gray-600 text-sm md:text-base"
                >
                  Shop
                </Link>
              </div>
            </nav>

            {/* Logo */}
            <div className="col-span-1 md:col-span-2 justify-self-center">
              <Link to="/">
                <img
                  src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/646b5185a94bf985becf351a_Coffe_logo%20(1).svg"
                  alt="Cafiend Coffee Logo"
                  className="w-[120px] md:w-[183px] h-auto"
                />
              </Link>
            </div>

            {/* Search and Cart */}
            <div className="col-span-1 justify-self-end flex items-center gap-4">
              {/* Cart */}
              <div className="relative">
                <Link to="/cart" className="flex items-center text-black text-lg md:text-xl hover:text-gray-600 relative py-2 px-2 md:px-4 font-bold">
                  Cart
                  <div className="absolute -top-1 -right-1 bg-black text-background text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
