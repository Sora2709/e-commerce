import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { productService } from '../services/productService'
import ProductCard from '../components/ui/ProductCard'
import { 
  Grid, 
  ShoppingBag, 
  Star, 
  TrendingUp, 
  Clock,
  ChevronRight,
  Search,
  Filter,
  Sparkles,
  LayoutGrid,
  List,
  X,
  Tag,
  BarChart3,
  Package,
  Layers,
  ArrowUpRight,
  Loader2,
  Check,
  FolderOpen,
  BookOpen,
  Home,
  Shirt,
  Smartphone,
  Heart
} from 'lucide-react'

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [popularProducts, setPopularProducts] = useState([])
  const [allProducts, setAllProducts] = useState([])
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('count')
  const [showFilters, setShowFilters] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const navigate = useNavigate()
  const isMounted = useRef(true)

  // Category icons mapping
  const categoryIcons = {
    'electronics': Smartphone,
    'fashion': Shirt,
    'clothing': Shirt,
    'home': Home,
    'sports': TrendingUp,
    'beauty': Heart,
    'books': BookOpen,
    'toys': Package,
    'automotive': ShoppingBag,
    'food': ShoppingBag,
    'health': Heart,
    'default': FolderOpen
  }

  // Category colors mapping
  const categoryColors = {
    'electronics': 'from-blue-500 to-blue-600',
    'fashion': 'from-rose-500 to-rose-600',
    'clothing': 'from-rose-500 to-rose-600',
    'home': 'from-emerald-500 to-emerald-600',
    'sports': 'from-orange-500 to-orange-600',
    'beauty': 'from-purple-500 to-purple-600',
    'books': 'from-amber-500 to-amber-600',
    'toys': 'from-red-500 to-red-600',
    'automotive': 'from-slate-500 to-slate-600',
    'food': 'from-green-500 to-green-600',
    'health': 'from-cyan-500 to-cyan-600',
    'default': 'from-slate-500 to-slate-600'
  }

  useEffect(() => {
    isMounted.current = true
    loadAllData()
    
    return () => {
      isMounted.current = false
    }
  }, [])

  const loadAllData = async () => {
    try {
      setLoading(true)
      const products = await fetchAllProducts()
      await Promise.all([
        fetchPopularProducts(),
        fetchCategories(products)
      ])
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      if (isMounted.current) {
        setLoading(false)
      }
    }
  }

  const fetchAllProducts = async () => {
    try {
      const response = await productService.getProducts({ limit: 1000 })
      const products = response.products || []
      if (isMounted.current) {
        setAllProducts(products)
      }
      return products
    } catch (error) {
      console.error('Error fetching all products:', error)
      return []
    }
  }

  const getRealProductCount = (categoryName, products = allProducts) => {
    if (!categoryName || !products.length) return 0
    const searchCategory = categoryName.toLowerCase().trim()
    const count = products.filter(product => {
      const productCategory = product.category?.toLowerCase().trim()
      return productCategory === searchCategory
    }).length
    return count
  }

  const fetchCategories = async (products = allProducts) => {
    try {
      const categoriesFromProducts = extractCategoriesFromProducts(products)
      let finalCategories = []
      
      if (categoriesFromProducts.length > 0) {
        finalCategories = categoriesFromProducts
      } else {
        try {
          const apiResponse = await productService.getCategories()
          const apiCategories = apiResponse.data || apiResponse.categories || []
          if (apiCategories.length > 0) {
            finalCategories = apiCategories.map(cat => ({
              name: cat.name || cat,
              displayName: formatCategoryName(cat.name || cat),
              description: getCategoryDescription(cat.name || cat),
              source: 'api'
            }))
          } else {
            finalCategories = getDefaultCategories()
          }
        } catch (apiError) {
          finalCategories = getDefaultCategories()
        }
      }
      
      processCategories(finalCategories, products)
    } catch (error) {
      console.error('Error in fetchCategories:', error)
      if (isMounted.current) setCategories([])
    }
  }

  const extractCategoriesFromProducts = (products) => {
    if (!products || products.length === 0) return []
    const uniqueCategories = [...new Set(products
      .map(p => p.category)
      .filter(Boolean)
      .map(cat => cat.trim())
    )]
    
    if (uniqueCategories.length === 0) return []
    
    return uniqueCategories.map(category => {
      const categoryName = category.toLowerCase()
      const count = getRealProductCount(categoryName, products)
      return {
        name: categoryName,
        displayName: formatCategoryName(category),
        description: getCategoryDescription(category),
        source: 'database',
        initialCount: count
      }
    })
  }

  const processCategories = (categoriesList, products = allProducts) => {
    if (!categoriesList || categoriesList.length === 0) {
      if (isMounted.current) setCategories([])
      return
    }
    
    const processedCategories = categoriesList.map(category => {
      const categoryName = category.name || category
      const realProductCount = getRealProductCount(categoryName, products)
      let featuredProduct = null
      
      if (realProductCount > 0) {
        featuredProduct = products.find(product => {
          const productCategory = product.category?.toLowerCase().trim()
          return productCategory === categoryName.toLowerCase().trim()
        })
      }
      
      const IconComponent = categoryIcons[categoryName.toLowerCase()] || categoryIcons.default
      const colorClass = categoryColors[categoryName.toLowerCase()] || categoryColors.default
      
      return {
        name: categoryName,
        displayName: category.displayName || formatCategoryName(categoryName),
        productCount: realProductCount,
        featuredProduct: featuredProduct,
        trending: category.trending || realProductCount > 3,
        description: category.description || getCategoryDescription(categoryName),
        image: category.image || null,
        icon: IconComponent,
        colorClass: colorClass,
        source: category.source || 'unknown'
      }
    })
    
    const sortedCategories = processedCategories.sort((a, b) => b.productCount - a.productCount)
    if (isMounted.current) setCategories(sortedCategories)
  }

  const getDefaultCategories = () => {
    const products = allProducts || []
    const defaultCats = [
      {
        name: 'electronics',
        displayName: 'Electronics',
        description: 'Latest gadgets, smartphones, laptops, and tech accessories',
        trending: true,
        source: 'default'
      },
      {
        name: 'fashion',
        displayName: 'Fashion',
        description: 'Trendy clothing, footwear, and accessories for all seasons',
        trending: true,
        source: 'default'
      },
      {
        name: 'home',
        displayName: 'Home & Living',
        description: 'Furniture, decor, and appliances for your living space',
        trending: false,
        source: 'default'
      },
      {
        name: 'sports',
        displayName: 'Sports',
        description: 'Fitness equipment, sportswear, and outdoor gear',
        trending: true,
        source: 'default'
      },
      {
        name: 'beauty',
        displayName: 'Beauty',
        description: 'Skincare, makeup, and personal care products',
        trending: true,
        source: 'default'
      },
      {
        name: 'books',
        displayName: 'Books',
        description: 'Best sellers, novels, and educational materials',
        trending: false,
        source: 'default'
      }
    ]
    
    return defaultCats.map(cat => ({
      ...cat,
      initialCount: getRealProductCount(cat.name, products)
    }))
  }

  const fetchPopularProducts = async () => {
    try {
      const response = await productService.getProducts({ 
        sort: '-rating',
        limit: 4 
      })
      if (isMounted.current) {
        setPopularProducts(response.products || [])
      }
    } catch (error) {
      console.error('Error fetching popular products:', error)
      if (isMounted.current) setPopularProducts([])
    }
  }

  const formatCategoryName = (name) => {
    if (!name) return 'Uncategorized'
    return name
      .split(/[_\s]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  const getCategoryDescription = (category) => {
    const descriptions = {
      electronics: 'Latest gadgets, smartphones, laptops, and tech accessories',
      fashion: 'Trendy clothing, footwear, and accessories for all seasons',
      clothing: 'Trendy clothing, footwear, and accessories',
      home: 'Furniture, decor, and appliances for your living space',
      sports: 'Fitness equipment, sportswear, and outdoor gear',
      beauty: 'Skincare, makeup, and personal care products',
      books: 'Best sellers, novels, and educational materials',
      toys: 'Fun and educational toys for all ages',
      automotive: 'Car accessories, tools, and maintenance products',
      food: 'Delicious food, snacks, and beverages',
      health: 'Health supplements, vitamins, and wellness products'
    }
    return descriptions[category?.toLowerCase()] || `Explore our ${category} collection`
  }

  const handleCategoryClick = (categoryName) => {
    if (!categoryName) return
    navigate(`/products?category=${categoryName.toLowerCase()}`)
  }

  const handleViewProducts = (categoryName) => {
    if (!categoryName) return
    navigate(`/products?category=${categoryName}`)
  }

  const stats = [
    { 
      label: 'Categories', 
      value: categories.length,
      icon: Layers, 
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    { 
      label: 'Total Products', 
      value: allProducts.length,
      icon: Package, 
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600'
    },
    { 
      label: 'Active Collections', 
      value: categories.filter(cat => cat.productCount > 0).length, 
      icon: BarChart3, 
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ]

  const sortOptions = [
    { label: 'Most Products', value: 'count', icon: TrendingUp },
    { label: 'Alphabetical', value: 'name', icon: Tag },
    { label: 'Trending', value: 'trending', icon: Sparkles }
  ]

  const filteredCategories = categories.filter(category => {
    if (!category) return false
    const searchLower = searchTerm.toLowerCase()
    return (
      (category.displayName && category.displayName.toLowerCase().includes(searchLower)) ||
      (category.name && category.name.toLowerCase().includes(searchLower)) ||
      (category.description && category.description.toLowerCase().includes(searchLower))
    )
  })

  const sortedCategories = [...filteredCategories].sort((a, b) => {
    switch(sortBy) {
      case 'count':
        return (b.productCount || 0) - (a.productCount || 0)
      case 'name':
        return (a.displayName || a.name || '').localeCompare(b.displayName || b.name || '')
      case 'trending':
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0)
      default:
        return 0
    }
  })

  const refreshCategories = async () => {
    try {
      setRefreshing(true)
      const products = await fetchAllProducts()
      await fetchCategories(products)
    } catch (error) {
      console.error('Error refreshing categories:', error)
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
            <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Collections</span>
            <div className="w-8 h-px bg-gradient-to-l from-slate-300 to-transparent"></div>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                Product Categories
              </h1>
              <p className="text-lg text-slate-600">
                Explore curated collections designed for modern living. Each category is carefully selected to bring you the finest products.
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-3xl font-bold text-slate-900">{allProducts.length}</div>
                <div className="text-sm text-slate-500">Total Products</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`p-2 ${stat.bgColor} rounded-lg`}>
                        <Icon className={`w-4 h-4 ${stat.textColor}`} />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-600">{stat.label}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Controls Section */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            {/* Search and View Mode */}
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
              
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === 'grid' 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === 'list' 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Sort and Actions */}
            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              
              <button
                onClick={refreshCategories}
                disabled={refreshing}
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all duration-300 text-sm font-medium disabled:opacity-50"
              >
                {refreshing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Info */}
        {sortedCategories.length > 0 && (
          <div className="mb-6">
            <p className="text-slate-700">
              Showing <span className="font-semibold">{sortedCategories.length}</span> collections
              {searchTerm && (
                <span className="text-slate-500"> matching "{searchTerm}"</span>
              )}
            </p>
          </div>
        )}

        {/* Categories Grid/List */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-slate-200 rounded-2xl aspect-square mb-4"></div>
                <div className="h-4 bg-slate-200 rounded mb-3 w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : sortedCategories.length > 0 ? (
          <>
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' 
              : 'space-y-6'
            }>
              {sortedCategories.map((category, index) => {
                const Icon = category.icon
                
                return (
                  <div
                    key={`${category.name}-${index}-${category.productCount}`}
                    className={`group ${
                      viewMode === 'list' ? 'bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all' : ''
                    }`}
                    onClick={() => handleCategoryClick(category.name)}
                  >
                    {viewMode === 'grid' ? (
                      // Grid View
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2">
                        {/* Category Header */}
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 ${category.colorClass} rounded-xl flex items-center justify-center text-white`}>
                                <Icon className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-slate-900 text-lg">
                                  {category.displayName || formatCategoryName(category.name)}
                                </h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <div className="text-sm text-slate-500">
                                    {category.productCount} product{category.productCount !== 1 ? 's' : ''}
                                  </div>
                                  {category.trending && (
                                    <div className="px-2 py-0.5 bg-orange-50 text-orange-600 rounded-full text-xs font-medium">
                                      Trending
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-slate-600 text-sm mb-6 line-clamp-2">
                            {category.description}
                          </p>
                        </div>
                        
                        {/* Featured Product Preview */}
                        {category.featuredProduct && (
                          <div className="relative h-48 bg-slate-50 overflow-hidden">
                            <img
                              src={category.featuredProduct.images?.[0] || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'}
                              alt={category.displayName}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                          </div>
                        )}
                        
                        {/* Footer */}
                        <div className="p-6 border-t border-slate-100">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleViewProducts(category.name)
                            }}
                            disabled={category.productCount === 0}
                            className={`w-full py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                              category.productCount > 0
                                ? 'bg-slate-900 text-white hover:bg-slate-800'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            <span>
                              {category.productCount > 0 
                                ? `Shop ${category.productCount} product${category.productCount !== 1 ? 's' : ''}`
                                : 'No Products Yet'
                              }
                            </span>
                            {category.productCount > 0 && (
                              <ArrowUpRight className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      // List View
                      <div className="flex items-center p-6">
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                          <div className={`w-full h-full ${category.colorClass} flex items-center justify-center`}>
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                        </div>
                        
                        <div className="ml-6 flex-grow">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                                {category.displayName || formatCategoryName(category.name)}
                              </h3>
                              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                                {category.description}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              {category.trending && (
                                <div className="px-3 py-1 bg-gradient-to-r from-orange-50 to-orange-100 text-orange-700 rounded-full text-xs font-medium">
                                  Trending
                                </div>
                              )}
                              <div className="text-right">
                                <div className="text-xl font-bold text-slate-900">
                                  {category.productCount}
                                </div>
                                <div className="text-xs text-slate-500">Products</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between mt-4">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleViewProducts(category.name)
                              }}
                              disabled={category.productCount === 0}
                              className={`px-5 py-2.5 rounded-xl font-medium transition-all text-sm ${
                                category.productCount > 0
                                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              {category.productCount > 0 ? 'View Collection' : 'No Products'}
                            </button>
                            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          // Empty State
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Grid className="w-12 h-12 text-slate-400" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-3">No Collections Found</h3>
            <p className="text-slate-600 max-w-md mx-auto mb-8 text-lg">
              {allProducts.length === 0
                ? 'Start by adding products to your store'
                : `Found ${allProducts.length} products but no categories assigned`
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {allProducts.length > 0 && (
                <Link
                  to="/admin/products"
                  className="px-6 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-300"
                >
                  Manage Products
                </Link>
              )}
              <Link
                to="/products"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        )}

        {/* Popular Products Section */}
        {popularProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-amber-50 rounded-lg">
                    <Star className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="text-sm font-medium text-amber-600 uppercase tracking-wider">Editor's Pick</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                  Featured Products
                </h2>
                <p className="text-lg text-slate-600">
                  Hand-selected favorites from our collections
                </p>
              </div>
              <Link
                to="/products?sort=-rating"
                className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium group text-lg"
              >
                <span>View all featured</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularProducts.slice(0, 4).map((product) => (
                <div key={product._id} className="group">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 pb-10">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-12 lg:p-16 text-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}></div>
            </div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Explore More Collections
              </h2>
              <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Discover our complete catalog with thousands of curated products
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/products"
                  className="px-10 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-2xl hover:shadow-3xl"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Browse All Products
                </Link>
                <Link
                  to="/contact"
                  className="px-10 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Categories