import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Menu, Search, User, X } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const { items } = useCartStore()
  
  const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0)
  
  const navigation = [
    { name: 'New arrivals', href: '/products' },
    { name: 'Sneakers', href: '/products/sneakers' },
    { name: 'Formal', href: '/products/formal' },
    { name: 'Boots', href: '/products/boots' },
  ]
  
  const isActive = (path: string) => location.pathname === path

  return (
    <>
    <div className="bg-gray-950 px-4 py-2 text-center text-[11px] font-semibold tracking-wide text-white">
      Free delivery in Kakamega · Secure M-Pesa checkout · Easy returns
    </div>
    <nav className="bg-white/95 border-b border-gray-200 sticky top-0 z-50 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" onClick={() => setIsMenuOpen(false)}>
            <div className="flex h-10 w-10 -skew-x-6 items-center justify-center bg-primary-500 text-sm font-black text-white"><span className="skew-x-6">FK</span></div>
            <div className="text-xl font-black uppercase tracking-[-0.04em] text-gray-950">Fly Kicks</div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-7">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'text-primary-700'
                    : 'text-gray-700 hover:text-gray-950'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
          
          {/* Right side links */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link
              to="/products"
              className="hidden sm:flex h-10 w-10 items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-gray-950 transition-colors"
              aria-label="Search products"
            >
              <Search className="h-4 w-4" />
            </Link>

            {/* Account */}
            <Link
              to="/account"
              className="hidden sm:flex h-10 w-10 items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-gray-950 transition-colors"
              aria-label="Account"
            >
              <User className="h-4 w-4" />
            </Link>
            
            {/* Cart */}
            <Link to="/cart" className="relative flex h-10 items-center gap-2 px-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 hover:text-gray-950 transition-colors">
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartItemsCount > 0 && (
                <span className="bg-primary-600 text-white text-xs rounded-full h-5 min-w-5 px-1 flex items-center justify-center font-medium">
                  {cartItemsCount}
                </span>
              )}
            </Link>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-950 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 py-4"
          >
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-primary-600'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/account"
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive('/account') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                Account
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
    </>
  )
}

export default Navbar
