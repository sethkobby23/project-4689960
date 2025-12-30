import { useState } from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

export default function Navbar({ isScrolled }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '#shop' },
    { name: 'Categories', href: '#shop' },
    { name: 'About', href: '#about' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Styled Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center group">
              <span className={`text-3xl font-bold transition-all duration-300 ${isScrolled ? 'text-blue-600' : 'text-white'} hover:scale-105`} style={{ fontFamily: 'Fredoka, sans-serif', letterSpacing: '-0.5px' }}>
                Happy<span className={`${isScrolled ? 'text-orange-500' : 'text-orange-400'}`}>Paws</span>Play
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-600 whitespace-nowrap cursor-pointer ${isScrolled ? 'text-gray-700' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className={`transition-colors hover:text-blue-600 cursor-pointer ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              <i className="ri-search-line text-xl"></i>
            </button>
            <button className={`transition-colors hover:text-blue-600 cursor-pointer ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              <i className="ri-heart-line text-xl"></i>
            </button>
            <button className={`relative transition-colors hover:text-blue-600 cursor-pointer ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              <i className="ri-shopping-cart-line text-xl"></i>
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 cursor-pointer"
          >
            <i className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl ${isScrolled ? 'text-gray-700' : 'text-white'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
              <button className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                <i className="ri-search-line text-xl"></i>
              </button>
              <button className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                <i className="ri-heart-line text-xl"></i>
              </button>
              <button className="relative text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                <i className="ri-shopping-cart-line text-xl"></i>
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
