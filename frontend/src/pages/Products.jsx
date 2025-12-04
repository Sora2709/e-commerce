import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard'
import { productService } from '../services/productService'
import { 
  Search,
  Filter,
  X,
  Grid,
  List,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
  Package,
  Shield,
  Truck,
  RefreshCw,
  SlidersHorizontal,
  Zap,
  ShoppingBag,
  ArrowUpDown,
  Clock,
  TrendingUp,
  Hash,
  Check,
  ChevronDown,
  ChevronUp,
  Loader2,
  MoveRight
} from 'lucide-react'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [viewMode, setViewMode] = useState('grid')
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [ratingFilter, setRatingFilter] = useState(null)
  const [stockFilter, setStockFilter] = useState('all')
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState(new Set())
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false)
  
  // Get filter values from URL params
  const searchTerm = searchParams.get('search') || ''
  const category = searchParams.get('category') || ''
  const sortBy = searchParams.get('sort') || '-createdAt'
  const page = parseInt(searchParams.get('page') || '1')
  const [totalPages, setTotalPages] = useState(1)
  const [totalProducts, setTotalProducts] = useState(0)

  const navigate = useNavigate()

  const sortOptions = [
    { value: '-createdAt', label: 'Newest', icon: Clock },
    { value: 'price', label: 'Price: Low to High', icon: TrendingUp },
    { value: '-price', label: 'Price: High to Low', icon: TrendingUp },
    { value: '-rating', label: 'Top Rated', icon: Star },
    { value: 'name', label: 'Name: A-Z', icon: Hash }
  ]

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [searchParams])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      
      const queryParams = {
        search: searchTerm,
        category,
        sortBy,
        page,
        limit: viewMode === 'grid' ? 12 : 6,
        minPrice: priceRange[0],
        maxPrice: priceRange[1],
        rating: ratingFilter,
        inStock: stockFilter === 'inStock' ? true : stockFilter === 'outOfStock' ? false : undefined
      }
      
      const response = await productService.getProducts(queryParams)
      setProducts(response.products || [])
      setTotalPages(response.totalPages || 1)
      setTotalProducts(response.total || 0)
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const categoriesList = await productService.getCategories()
      
      let categoriesArray = []
      
      if (Array.isArray(categoriesList)) {
        categoriesArray = categoriesList
      } else if (categoriesList?.data && Array.isArray(categoriesList.data)) {
        categoriesArray = categoriesList.data
      } else if (categoriesList?.categories && Array.isArray(categoriesList.categories)) {
        categoriesArray = categoriesList.categories
      } else if (categoriesList?.results) {
        categoriesArray = categoriesList.results
      } else if (categoriesList && typeof categoriesList === 'object') {
        categoriesArray = Object.values(categoriesList)
      }
      
      // Process categories - REMOVED COUNT
      categoriesArray = categoriesArray
        .filter(item => item !== null && item !== undefined)
        .map(item => {
          if (typeof item === 'string') return item
          if (typeof item === 'object') {
            return {
              _id: item._id || item.id || Math.random().toString(),
              name: item.name || item.category || item.title || 'Unknown',
              slug: item.slug || item.name?.toLowerCase().replace(/\s+/g, '-') || 'unknown'
            }
          }
          return String(item)
        })
        .filter(item => {
          const itemName = typeof item === 'string' ? item.toLowerCase() : item.name?.toLowerCase()
          return !itemName?.includes('all categ') && itemName !== 'all' && itemName !== 'all products'
        })
      
      setCategories(categoriesArray)
    } catch (error) {
      console.error('Error fetching categories:', error)
      setCategories([
        { name: 'Electronics', slug: 'electronics' },
        { name: 'Apparel', slug: 'clothing' },
        { name: 'Home', slug: 'home' },
        { name: 'Books', slug: 'books' },
        { name: 'Sports', slug: 'sports' },
        { name: 'Beauty', slug: 'beauty' }
      ])
    }
  }

  const updateSearchParams = (updates) => {
    const newParams = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value)
      } else {
        newParams.delete(key)
      }
    })
    newParams.set('page', '1')
    setSearchParams(newParams)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const searchValue = formData.get('search')
    updateSearchParams({ search: searchValue })
  }

  const handleCategoryChange = (newCategory) => {
    updateSearchParams({ category: newCategory })
  }

  const handleSortChange = (newSort) => {
    updateSearchParams({ sort: newSort })
    setSortDropdownOpen(false)
  }

  const handleClearFilters = () => {
    setSearchParams({})
    setPriceRange([0, 2000])
    setRatingFilter(null)
    setStockFilter('all')
    setSelectedFilters(new Set())
  }

  const handlePriceRangeChange = (index, value) => {
    const newRange = [...priceRange]
    newRange[index] = parseInt(value) || 0
    setPriceRange(newRange)
  }

  const applyPriceFilter = () => {
    updateSearchParams({ 
      minPrice: priceRange[0],
      maxPrice: priceRange[1]
    })
    setSelectedFilters(prev => {
      const newSet = new Set(prev)
      newSet.add(`price-${priceRange[0]}-${priceRange[1]}`)
      return newSet
    })
  }

  const handleRatingFilter = (rating) => {
    if (ratingFilter === rating) {
      setRatingFilter(null)
      updateSearchParams({ rating: '' })
      setSelectedFilters(prev => {
        const newSet = new Set(prev)
        newSet.delete(`rating-${rating}`)
        return newSet
      })
    } else {
      setRatingFilter(rating)
      updateSearchParams({ rating })
      setSelectedFilters(prev => {
        const newSet = new Set(prev)
        newSet.add(`rating-${rating}`)
        return newSet
      })
    }
  }

  const handleStockFilter = (stockType) => {
    if (stockFilter === stockType) {
      setStockFilter('all')
      updateSearchParams({ stock: '' })
      setSelectedFilters(prev => {
        const newSet = new Set(prev)
        newSet.delete(`stock-${stockType}`)
        return newSet
      })
    } else {
      setStockFilter(stockType)
      updateSearchParams({ stock: stockType })
      setSelectedFilters(prev => {
        const newSet = new Set(prev)
        newSet.add(`stock-${stockType}`)
        return newSet
      })
    }
  }

  const removeFilter = (filterKey) => {
    if (filterKey.startsWith('rating-')) {
      const rating = filterKey.split('-')[1]
      setRatingFilter(null)
      updateSearchParams({ rating: '' })
    } else if (filterKey.startsWith('stock-')) {
      setStockFilter('all')
      updateSearchParams({ stock: '' })
    } else if (filterKey.startsWith('price-')) {
      setPriceRange([0, 2000])
      updateSearchParams({ minPrice: '', maxPrice: '' })
    } else if (filterKey === 'category') {
      updateSearchParams({ category: '' })
    } else if (filterKey === 'search') {
      updateSearchParams({ search: '' })
    }
    
    setSelectedFilters(prev => {
      const newSet = new Set(prev)
      newSet.delete(filterKey)
      return newSet
    })
  }

  const getCategoryName = (cat) => {
    if (typeof cat === 'string') return cat
    if (typeof cat === 'object' && cat !== null) {
      return cat.name || cat.category || cat.title || 'Unknown'
    }
    return String(cat)
  }

  const getCategoryValue = (cat) => {
    if (typeof cat === 'string') return cat
    if (typeof cat === 'object' && cat !== null) {
      return cat._id || cat.id || cat.slug || cat.name || 'unknown'
    }
    return String(cat)
  }

  const currentSort = sortOptions.find(option => option.value === sortBy) || sortOptions[0]

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
            <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Browse Collection</span>
            <div className="w-8 h-px bg-gradient-to-l from-slate-300 to-transparent"></div>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-3 tracking-tight">
                Premium Products
              </h1>
              <p className="text-lg text-slate-600">
                Discover curated items that combine quality, design, and innovation
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-3xl font-bold text-slate-900">{totalProducts}</div>
                <div className="text-sm text-slate-500">Total Products</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters - Modern Design */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              {/* Search Box */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    name="search"
                    type="text"
                    placeholder="Search products..."
                    defaultValue={searchTerm}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </form>
              </div>

              {/* Categories */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-slate-900">Categories</h3>
                  <span className="text-xs text-slate-500">{categories.length}</span>
                </div>
                <div className="space-y-2">
                  {categories.map((cat) => {
                    const categoryName = getCategoryName(cat)
                    const categoryValue = getCategoryValue(cat)
                    
                    return (
                      <button
                        key={categoryValue}
                        onClick={() => handleCategoryChange(categoryValue)}
                        className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-xl transition-all duration-300 group ${
                          category === categoryValue 
                            ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200' 
                            : 'hover:bg-slate-50 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            category === categoryValue ? 'bg-blue-500' : 'bg-slate-300 group-hover:bg-blue-400'
                          }`}></div>
                          <span className="font-medium text-sm">{categoryName}</span>
                        </div>
                        <MoveRight className="w-3 h-3 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Price Range */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900 mb-6">Price Range</h3>
                <div className="space-y-6">
                  <div className="relative pt-6">
                    <div className="relative h-1 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full">
                      <div 
                        className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                        style={{ 
                          left: `${(priceRange[0] / 2000) * 100}%`,
                          right: `${100 - (priceRange[1] / 2000) * 100}%`
                        }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm text-slate-600 mt-4">
                      <span className="font-medium">${priceRange[0]}</span>
                      <span className="font-medium">${priceRange[1]}</span>
                    </div>
                  </div>
                  <button
                    onClick={applyPriceFilter}
                    className="w-full bg-gradient-to-r from-slate-900 to-slate-800 text-white py-3 rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-300 font-medium text-sm"
                  >
                    Apply Price Filter
                  </button>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Rating</h3>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRatingFilter(rating)}
                      className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${
                        ratingFilter === rating
                          ? 'bg-gradient-to-r from-amber-50 to-amber-100 text-amber-700 border border-amber-200'
                          : 'hover:bg-slate-50 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i}
                            className={`w-4 h-4 ${
                              i < rating 
                                ? ratingFilter === rating ? 'fill-amber-500 text-amber-500' : 'fill-slate-300 text-slate-300'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium">
                        {rating}+ Stars
                      </span>
                      {ratingFilter === rating && (
                        <Check className="w-4 h-4 ml-auto text-amber-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Store Features */}
              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-slate-900">Premium Features</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
                      <Shield className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-sm text-slate-700">Secure Payments</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                      <Truck className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-sm text-slate-700">Free Shipping</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center">
                      <Package className="w-3 h-3 text-purple-600" />
                    </div>
                    <span className="text-sm text-slate-700">Easy Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Filters Bar */}
            <div className="mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                {/* Mobile Filters Toggle */}
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-medium"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {selectedFilters.size > 0 && (
                    <span className="bg-white text-slate-900 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {selectedFilters.size}
                    </span>
                  )}
                </button>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-all duration-300 ${
                        viewMode === 'grid' 
                          ? 'bg-white text-slate-900 shadow-sm' 
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg transition-all duration-300 ${
                        viewMode === 'list' 
                          ? 'bg-white text-slate-900 shadow-sm' 
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                      className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-xl hover:border-slate-400 transition-colors text-sm font-medium"
                    >
                      <ArrowUpDown className="w-4 h-4" />
                      <span>Sort: {currentSort.label}</span>
                      {sortDropdownOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    
                    {sortDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg z-50">
                        {sortOptions.map((option) => {
                          const Icon = option.icon
                          return (
                            <button
                              key={option.value}
                              onClick={() => handleSortChange(option.value)}
                              className={`flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-slate-50 ${
                                sortBy === option.value ? 'text-blue-600 bg-blue-50' : 'text-slate-700'
                              } first:rounded-t-xl last:rounded-b-xl`}
                            >
                              <Icon className="w-4 h-4" />
                              <span className="text-sm font-medium">{option.label}</span>
                              {sortBy === option.value && (
                                <Check className="w-4 h-4 ml-auto text-blue-500" />
                              )}
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {selectedFilters.size > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-medium text-slate-700">Active Filters:</span>
                    <button
                      onClick={handleClearFilters}
                      className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Clear all
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(selectedFilters).map((filter) => {
                      let label = filter
                      let color = 'blue'
                      
                      if (filter.startsWith('rating-')) {
                        const rating = filter.split('-')[1]
                        label = `${rating}+ Stars`
                        color = 'amber'
                      } else if (filter.startsWith('stock-')) {
                        const stock = filter.split('-')[1]
                        label = stock === 'inStock' ? 'In Stock' : 'Out of Stock'
                        color = stock === 'inStock' ? 'green' : 'red'
                      } else if (filter.startsWith('price-')) {
                        const [_, min, max] = filter.split('-')
                        label = `$${min} - $${max}`
                        color = 'blue'
                      } else if (filter === 'category') {
                        label = `Category: ${getCategoryName(category)}`
                        color = 'green'
                      } else if (filter === 'search') {
                        label = `Search: "${searchTerm}"`
                        color = 'purple'
                      }
                      
                      const colorClasses = {
                        blue: 'bg-blue-50 text-blue-700 border-blue-200',
                        amber: 'bg-amber-50 text-amber-700 border-amber-200',
                        green: 'bg-green-50 text-green-700 border-green-200',
                        red: 'bg-red-50 text-red-700 border-red-200',
                        purple: 'bg-purple-50 text-purple-700 border-purple-200'
                      }
                      
                      return (
                        <div
                          key={filter}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${colorClasses[color]}`}
                        >
                          <span className="text-sm font-medium">{label}</span>
                          <button
                            onClick={() => removeFilter(filter)}
                            className="p-0.5 hover:bg-white/50 rounded"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8' 
                : 'space-y-6'
              }>
                {[...Array(viewMode === 'grid' ? 6 : 4)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-slate-200 rounded-2xl aspect-square mb-4"></div>
                    <div className="h-4 bg-slate-200 rounded mb-3 w-3/4"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                <div className={viewMode === 'grid' 
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8' 
                  : 'space-y-6'
                }>
                  {products.map((product) => (
                    <div key={product._id} className="group">
                      <ProductCard 
                        product={product} 
                        viewMode={viewMode}
                      />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-16 flex justify-center">
                    <nav className="flex items-center gap-2">
                      <button
                        onClick={() => updateSearchParams({ page: page - 1 })}
                        disabled={page === 1}
                        className="p-3 rounded-xl border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum
                        if (totalPages <= 5) {
                          pageNum = i + 1
                        } else if (page <= 3) {
                          pageNum = i + 1
                        } else if (page >= totalPages - 2) {
                          pageNum = totalPages - 4 + i
                        } else {
                          pageNum = page - 2 + i
                        }
                        
                        return (
                          <button
                            key={pageNum}
                            onClick={() => updateSearchParams({ page: pageNum })}
                            className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                              page === pageNum
                                ? 'bg-slate-900 text-white shadow-lg'
                                : 'border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
                            }`}
                          >
                            {pageNum}
                          </button>
                        )
                      })}
                      
                      <button
                        onClick={() => updateSearchParams({ page: page + 1 })}
                        disabled={page === totalPages}
                        className="p-3 rounded-xl border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </nav>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-slate-400" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-3">No Products Found</h3>
                <p className="text-slate-600 max-w-md mx-auto mb-8 text-lg">
                  We couldn't find any products matching your criteria. Try adjusting your search or filters.
                </p>
                {selectedFilters.size > 0 ? (
                  <button
                    onClick={handleClearFilters}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-300"
                  >
                    <RefreshCw className="w-5 h-5" />
                    Clear All Filters
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/')}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-300"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Continue Shopping
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal - Premium Design */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowMobileFilters(false)}
          />
          <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white overflow-y-auto">
            <div className="sticky top-0 z-10 bg-white border-b border-slate-200">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Filter className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Filters</h2>
                </div>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-4 text-lg">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => {
                    const categoryName = getCategoryName(cat)
                    const categoryValue = getCategoryValue(cat)
                    
                    return (
                      <button
                        key={categoryValue}
                        onClick={() => {
                          handleCategoryChange(categoryValue)
                          setShowMobileFilters(false)
                        }}
                        className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${
                          category === categoryValue 
                            ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200' 
                            : 'hover:bg-slate-50 border border-transparent'
                        }`}
                      >
                        <span className="font-medium">{categoryName}</span>
                        <MoveRight className="w-4 h-4 text-slate-400" />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-4 text-lg">Price Range</h3>
                <div className="space-y-6">
                  <div className="relative pt-6">
                    <div className="relative h-1 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full">
                      <div 
                        className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                        style={{ 
                          left: `${(priceRange[0] / 2000) * 100}%`,
                          right: `${100 - (priceRange[1] / 2000) * 100}%`
                        }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm text-slate-600 mt-4">
                      <span className="font-medium">${priceRange[0]}</span>
                      <span className="font-medium">${priceRange[1]}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      applyPriceFilter()
                      setShowMobileFilters(false)
                    }}
                    className="w-full bg-gradient-to-r from-slate-900 to-slate-800 text-white py-3 rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-300 font-medium"
                  >
                    Apply Price Filter
                  </button>
                </div>
              </div>

              {/* Clear All Button */}
              {selectedFilters.size > 0 && (
                <div className="pt-6 border-t border-slate-200">
                  <button
                    onClick={() => {
                      handleClearFilters()
                      setShowMobileFilters(false)
                    }}
                    className="w-full py-4 bg-gradient-to-r from-red-50 to-red-100 text-red-700 font-semibold rounded-xl hover:from-red-100 hover:to-red-200 transition-all duration-300 border border-red-200"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Products