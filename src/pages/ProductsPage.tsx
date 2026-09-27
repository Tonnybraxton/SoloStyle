import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, ShoppingCart, SlidersHorizontal, Star } from 'lucide-react'
import { ApiService } from '@/lib/api'
import { useCartStore } from '@/store/cartStore'
import { Category, Product } from '@/types'
import { formatCurrency } from '@/lib/utils'

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'stock'>('featured')
  const { addItem } = useCartStore()

  useEffect(() => {
    loadProducts()
  }, [selectedCategory])

  useEffect(() => {
    loadCategories()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      const filters = selectedCategory !== 'all' ? { category: selectedCategory } : undefined
      const data = await ApiService.getProducts(filters)
      setProducts(data)
    } catch (error) {
      console.error('Failed to load products:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadCategories = async () => {
    const data = await ApiService.getCategories()
    setCategories(data)
  }

  const handleAddToCart = (product: Product) => {
    const variant = product.variants.find((item) => item.availableStock > 0)
    if (variant) {
      addItem(product, variant)
    }
  }

  const categoryOptions = [
    { slug: 'all', name: 'All Shoes' },
    ...categories.map((category) => ({ slug: category.slug, name: category.name })),
  ]

  const brands = useMemo(() => {
    const uniqueBrands = Array.from(new Set(products.map((product) => product.brand))).sort()
    return ['all', ...uniqueBrands]
  }, [products])

  const getProductStock = (product: Product) =>
    product.variants.reduce((sum, variant) => sum + variant.availableStock, 0)

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const query = searchTerm.trim().toLowerCase()
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand

      return matchesSearch && matchesBrand
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-low') return a.basePrice - b.basePrice
      if (sortBy === 'price-high') return b.basePrice - a.basePrice
      if (sortBy === 'stock') return getProductStock(b) - getProductStock(a)
      return 0
    })
  }, [products, searchTerm, selectedBrand, sortBy])

  const resetFilters = () => {
    setSearchTerm('')
    setSelectedBrand('all')
    setSelectedCategory('all')
  }

  const getStockLabel = (product: Product) => {
    const stock = getProductStock(product)
    if (stock === 0) return 'Sold out'
    if (stock <= 8) return 'Low stock'
    return 'In stock'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="loading-skeleton h-10 w-72 mb-3"></div>
            <div className="loading-skeleton h-5 w-full max-w-xl"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="product-card">
                <div className="aspect-[4/3] loading-skeleton"></div>
                <div className="p-5">
                  <div className="loading-skeleton h-4 mb-2"></div>
                  <div className="loading-skeleton h-6 mb-4"></div>
                  <div className="loading-skeleton h-4"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-primary-700 mb-2">Fly Kicks Catalog</p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mb-3">
                Premium Shoes Collection
              </h1>
              <p className="text-base text-gray-600 max-w-2xl">
                Search authentic pairs, compare sizes, and choose the shoe that fits your day.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-gray-50 px-4 py-3 border border-gray-200">
                <div className="text-lg font-bold text-gray-950">{products.length}</div>
                <div className="text-xs text-gray-600">Products</div>
              </div>
              <div className="rounded-lg bg-gray-50 px-4 py-3 border border-gray-200">
                <div className="text-lg font-bold text-gray-950">{brands.length - 1}</div>
                <div className="text-xs text-gray-600">Brands</div>
              </div>
              <div className="rounded-lg bg-gray-50 px-4 py-3 border border-gray-200">
                <div className="text-lg font-bold text-gray-950">M-Pesa</div>
                <div className="text-xs text-gray-600">Checkout</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_auto] gap-4">
            <label className="relative block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="input-field w-full pl-10"
                placeholder="Search by shoe, brand, or style"
              />
            </label>

            <select
              value={selectedBrand}
              onChange={(event) => setSelectedBrand(event.target.value)}
              className="input-field min-w-[160px]"
              aria-label="Filter by brand"
            >
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand === 'all' ? 'All Brands' : brand}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as typeof sortBy)}
              className="input-field min-w-[170px]"
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="stock">Most Available</option>
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
              <SlidersHorizontal className="h-4 w-4" />
              Category
            </div>
            {categoryOptions.map((category) => (
              <button
                key={category.slug}
                onClick={() => setSelectedCategory(category.slug)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === category.slug
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-primary-300 hover:text-primary-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-950">{visibleProducts.length}</span> of {products.length} products
          </p>
          {(searchTerm || selectedBrand !== 'all' || selectedCategory !== 'all') && (
            <button onClick={resetFilters} className="text-sm font-semibold text-primary-700 hover:text-primary-800">
              Clear filters
            </button>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {visibleProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="product-card group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                <img
                  src={product.imageUrls[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div
                  className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                    getProductStock(product) === 0
                      ? 'bg-gray-900 text-white'
                      : getProductStock(product) <= 8
                      ? 'bg-warning-500 text-white'
                      : 'bg-white text-gray-800'
                  }`}
                >
                  {getStockLabel(product)}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-primary-700">{product.brand}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">4.8</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-950 mb-2 group-hover:text-primary-700 transition-colors">
                  {product.name}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="mb-4">
                  <div className="text-2xl font-bold text-gray-950 mb-3">
                    {formatCurrency(product.basePrice)}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {product.variants.slice(0, 4).map((variant) => (
                      <span
                        key={variant.id}
                        className={`px-2 py-1 text-xs rounded border ${
                          variant.availableStock > 0
                            ? 'border-gray-300 text-gray-700 bg-white'
                            : 'border-gray-200 text-gray-400 line-through bg-gray-50'
                        }`}
                      >
                        {variant.size}
                      </span>
                    ))}
                    {product.variants.length > 4 && (
                      <span className="px-2 py-1 text-xs text-gray-500">
                        +{product.variants.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link to={`/products/${product.id}`} className="flex-1 btn-secondary text-center text-sm py-2">
                    View Details
                  </Link>

                  {product.variants.some((variant) => variant.availableStock > 0) ? (
                    <button onClick={() => handleAddToCart(product)} className="btn-primary text-sm py-2 px-4">
                      <ShoppingCart className="h-4 w-4" />
                      <span>Add</span>
                    </button>
                  ) : (
                    <button disabled className="btn-primary text-sm py-2 px-4">
                      Sold Out
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {visibleProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-lg border border-gray-200 bg-white p-12 text-center shadow-sm"
          >
            <Search className="mx-auto mb-4 h-10 w-10 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No shoes found</h3>
            <p className="text-gray-600 mb-5">Try a different search, brand, or category filter.</p>
            <button onClick={resetFilters} className="btn-secondary">
              Reset Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default ProductsPage
