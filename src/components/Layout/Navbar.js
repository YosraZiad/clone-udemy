import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MagnifyingGlassIcon, 
  ShoppingCartIcon, 
  UserIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <span className="text-2xl font-bold text-udemy-purple">Udemy</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/courses" className="text-gray-700 hover:text-udemy-purple font-medium">
              الكورسات
            </Link>
            <div className="relative">
              <button className="text-gray-700 hover:text-udemy-purple font-medium">
                الأقسام
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="ابحث عن أي شيء"
                  className="w-full px-4 py-2 pl-10 pr-4 text-gray-900 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                  type="submit"
                  className="absolute left-3 top-1/2 transform -translate-y-1/2"
                >
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Side Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/instructor" className="text-gray-700 hover:text-udemy-purple font-medium">
              تدريس في Udemy
            </Link>
            <Link to="/cart" className="relative p-2">
              <ShoppingCartIcon className="h-6 w-6 text-gray-700 hover:text-udemy-purple" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Link>
            <div className="flex items-center space-x-2">
              <Link to="/login" className="btn-secondary text-sm">
                تسجيل الدخول
              </Link>
              <Link to="/register" className="btn-primary text-sm">
                إنشاء حساب
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-udemy-purple"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ابحث عن أي شيء"
                    className="w-full px-4 py-2 pl-10 pr-4 text-gray-900 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-udemy-purple"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2"
                  >
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                  </button>
                </div>
              </form>

              <Link
                to="/courses"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-udemy-purple"
                onClick={() => setIsMenuOpen(false)}
              >
                الكورسات
              </Link>
              <Link
                to="/instructor"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-udemy-purple"
                onClick={() => setIsMenuOpen(false)}
              >
                تدريس في Udemy
              </Link>
              <Link
                to="/cart"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-udemy-purple"
                onClick={() => setIsMenuOpen(false)}
              >
                السلة
              </Link>
              <div className="border-t pt-4 mt-4">
                <Link
                  to="/login"
                  className="block w-full text-center btn-secondary mb-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  تسجيل الدخول
                </Link>
                <Link
                  to="/register"
                  className="block w-full text-center btn-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  إنشاء حساب
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
