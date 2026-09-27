import { Link } from 'react-router-dom'
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#11110f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="mb-4 flex items-center gap-2 text-xl font-black uppercase tracking-tight text-white">
              <span className="flex h-9 w-9 items-center justify-center bg-primary-500 text-sm font-black text-white">
                FK
              </span>
              <span>Fly Kicks</span>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              Curated footwear for every move. Authentic pairs, secure M-Pesa payments and fast delivery across Kenya.
            </p>
            <div className="flex space-x-3 text-sm">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-gray-400 hover:text-white transition-colors duration-200" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-gray-400 hover:text-white transition-colors duration-200" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-gray-400 hover:text-white transition-colors duration-200" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gray-400">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-300 hover:text-white transition-colors duration-200">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products/sneakers" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Sneakers
                </Link>
              </li>
              <li>
                <Link to="/products/formal" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Formal Shoes
                </Link>
              </li>
              <li>
                <Link to="/products/boots" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Boots
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gray-400">Need help?</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="h-4 w-4 text-primary-400" />
                0791677818
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="h-4 w-4 text-primary-400" />
                Braxtonmaaka1@gmail.com
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <MapPin className="h-4 w-4 text-primary-400" />
                Braxton Maaka
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; 2026 Fly Kicks. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Terms of Service
            </Link>
            <Link to="/returns" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
