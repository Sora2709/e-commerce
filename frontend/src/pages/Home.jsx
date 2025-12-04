import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard'
import { productService } from '../services/productService'
import { 
  Truck, 
  Shield, 
  RefreshCw, 
  Star, 
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Clock,
  Award,
  ShoppingBag,
  Home as HomeIcon,
  Heart,
  BookOpen,
  Zap,
  Shirt,
  Smartphone,
  Check,
  ArrowUpRight,
  TrendingUp,
  Users,
  Package,
  Globe
} from 'lucide-react'
import toast from 'react-hot-toast'

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [categories, setCategories] = useState([])
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState({
    products: true,
    categories: true,
    all: true
  })
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const slideRef = useRef(null)
  const navigate = useNavigate()
  const isMounted = useRef(true)

  const heroSlides = [
    {
      id: 1,
      title: "Elevated Essentials",
      subtitle: "New Collection",
      description: "Minimalist design meets premium quality",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80&blur=50",
      color: "from-slate-900 to-slate-800",
      buttonText: "Explore Collection",
      link: "/products",
      badge: "New"
    },
    {
      id: 2,
      title: "Smart Living",
      subtitle: "Connected Devices",
      description: "Seamless integration for modern life",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80&blur=50",
      color: "from-blue-900/90 to-slate-900/90",
      buttonText: "Discover Tech",
      link: "/products?category=electronics",
      badge: "Trending"
    },
    {
      id: 3,
      title: "Crafted Excellence",
      subtitle: "Premium Materials",
      description: "Handcrafted pieces with attention to detail",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80&blur=50",
      color: "from-emerald-900/90 to-slate-900/90",
      buttonText: "View Selection",
      link: "/products?featured=true",
      badge: "Premium"
    }
  ]

  const features = [
    {
      icon: Truck,
      title: "Free Global Shipping",
      description: "On orders over $100",
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "256-bit encryption",
      color: "text-green-500",
      bg: "bg-green-50"
    },
    {
      icon: RefreshCw,
      title: "30-Day Returns",
      description: "Hassle-free returns",
      color: "text-purple-500",
      bg: "bg-purple-50"
    },
    {
      icon: Package,
      title: "Premium Packaging",
      description: "Eco-friendly materials",
      color: "text-amber-500",
      bg: "bg-amber-50"
    }
  ]

  // Category icons mapping
  const categoryIcons = {
    'all': <ShoppingBag className="w-6 h-6" />,
    'electronics': <Smartphone className="w-6 h-6" />,
    'fashion': <Shirt className="w-6 h-6" />,
    'clothing': <Shirt className="w-6 h-6" />,
    'home': <HomeIcon className="w-6 h-6" />,
    'beauty': <Heart className="w-6 h-6" />,
    'books': <BookOpen className="w-6 h-6" />,
    'sports': <Zap className="w-6 h-6" />,
    'toys': <ShoppingBag className="w-6 h-6" />,
    'automotive': <Truck className="w-6 h-6" />,
    'default': <ShoppingBag className="w-6 h-6" />
  }

  // Category colors mapping
  const categoryColors = {
    'all': 'from-slate-800 to-slate-900',
    'electronics': 'from-blue-500 to-blue-600',
    'fashion': 'from-rose-500 to-rose-600',
    'clothing': 'from-rose-500 to-rose-600',
    'home': 'from-emerald-500 to-emerald-600',
    'beauty': 'from-purple-500 to-purple-600',
    'books': 'from-amber-500 to-amber-600',
    'sports': 'from-orange-500 to-orange-600',
    'toys': 'from-red-500 to-red-600',
    'automotive': 'from-slate-500 to-slate-600',
    'default': 'from-slate-500 to-slate-600'
  }

  useEffect(() => {
    isMounted.current = true
    loadInitialData()
    
    // Auto slide hero carousel
    let slideInterval
    if (isAutoPlaying) {
      slideInterval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      }, 5000)
    }
    
    return () => {
      isMounted.current = false
      clearInterval(slideInterval)
    }
  }, [isAutoPlaying])

  const loadInitialData = async () => {
    try {
      const [allProductsResponse, featuredResponse, newArrivalsResponse] = await Promise.all([
        productService.getProducts({ limit: 1000 }),
        productService.getProducts({ featured: true, limit: 8 }),
        productService.getProducts({ sort: '-createdAt', limit: 8 })
      ])

      if (isMounted.current) {
        setAllProducts(allProductsResponse.products || [])
        setFeaturedProducts(featuredResponse.products || [])
        setNewArrivals(newArrivalsResponse.products || [])
        
        setLoading(prev => ({ ...prev, products: false, all: false }))
      }
      
      await fetchCategories(allProductsResponse.products || [])
      
    } catch (error) {
      console.error('Error loading initial data:', error)
      toast.error('Failed to load data')
      if (isMounted.current) {
        setLoading(prev => ({ ...prev, products: false, categories: false, all: false }))
      }
    }
  }

  const getRealProductCount = (categoryName, products = allProducts) => {
    if (!categoryName || categoryName === 'all') {
      return products.length
    }
    
    if (!products || products.length === 0) {
      return 0
    }
    
    const searchCategory = categoryName.toLowerCase().trim()
    const count = products.filter(product => {
      const productCategory = product.category?.toLowerCase().trim()
      return productCategory === searchCategory
    }).length
    
    return count
  }

  const extractCategoriesFromProducts = (products) => {
    if (!products || products.length === 0) return []
    
    const uniqueCategories = [...new Set(products
      .map(p => p.category)
      .filter(Boolean)
      .map(cat => cat.trim().toLowerCase())
    )]
    
    if (uniqueCategories.length === 0) return []
    
    const categoriesWithInfo = uniqueCategories.map(category => {
      const count = getRealProductCount(category, products)
      
      return {
        name: category,
        displayName: formatCategoryName(category),
        productCount: count,
        source: 'database'
      }
    }).filter(cat => cat.productCount > 0)
    
    return categoriesWithInfo
  }

  const fetchCategories = async (products = allProducts) => {
    try {
      if (isMounted.current) {
        setLoading(prev => ({ ...prev, categories: true }))
      }

      let categoriesList = []
      const categoriesFromProducts = extractCategoriesFromProducts(products)
      
      if (categoriesFromProducts.length > 0) {
        categoriesList = categoriesFromProducts
      } else {
        try {
          const apiCategories = await productService.getCategories()
          categoriesList = apiCategories.data || apiCategories.categories || []
        } catch (countError) {
          categoriesList = getDefaultCategories(products)
        }
      }
      
      let categoriesArray = []
      
      if (Array.isArray(categoriesList)) {
        categoriesArray = categoriesList
      } else if (categoriesList && categoriesList.data && Array.isArray(categoriesList.data)) {
        categoriesArray = categoriesList.data
      } else if (categoriesList && Array.isArray(categoriesList.categories)) {
        categoriesArray = categoriesList.categories
      } else if (categoriesList && categoriesList.results) {
        categoriesArray = categoriesList.results
      } else if (categoriesList && typeof categoriesList === 'object') {
        categoriesArray = Object.values(categoriesList).filter(item => typeof item === 'object')
      } else {
        categoriesArray = getDefaultCategories(products)
      }
      
      categoriesArray = categoriesArray
        .filter(item => item !== null && item !== undefined)
        .map(item => {
          let categoryName, displayName
          
          if (typeof item === 'string') {
            categoryName = item.toLowerCase().replace(/\s+/g, '-')
            displayName = formatCategoryName(item)
          } else if (typeof item === 'object') {
            categoryName = (item.slug || item.name || item.category || 'unknown')
              .toLowerCase()
              .replace(/\s+/g, '-')
            displayName = formatCategoryName(item.name || item.category || 'Unknown')
          } else {
            categoryName = String(item).toLowerCase().replace(/\s+/g, '-')
            displayName = formatCategoryName(String(item))
          }
          
          const realProductCount = getRealProductCount(categoryName, products)
          
          return {
            _id: item._id || item.id || Math.random().toString(),
            name: displayName,
            slug: categoryName,
            productCount: realProductCount,
            description: item.description || getCategoryDescription(categoryName),
            image: item.image
          }
        })
        .filter(category => {
          const categoryName = category.name?.toLowerCase()
          const categorySlug = category.slug?.toLowerCase()
          return !(categoryName === 'all categories' || categorySlug === 'all')
        })
      
      const totalProductsCount = products.length
      const allCategories = [
        {
          _id: 'all',
          name: 'All Categories',
          slug: 'all',
          productCount: totalProductsCount,
          description: 'Browse all products',
          isAll: true
        },
        ...categoriesArray.slice(0, 5)
      ]
      
      if (isMounted.current) {
        setCategories(allCategories)
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
      if (isMounted.current) {
        const defaultCats = getDefaultCategories(products)
        const allCategories = [
          {
            _id: 'all',
            name: 'All Categories',
            slug: 'all',
            productCount: products.length,
            description: 'Browse all products',
            isAll: true
          },
          ...defaultCats.slice(0, 5)
        ]
        setCategories(allCategories)
      }
    } finally {
      if (isMounted.current) {
        setLoading(prev => ({ ...prev, categories: false }))
      }
    }
  }

  const getDefaultCategories = (products = allProducts) => {
    const defaultCats = [
      {
        _id: 'electronics',
        name: 'Electronics',
        slug: 'electronics',
        productCount: getRealProductCount('electronics', products),
        description: 'Premium devices',
        image: '/uploads/categories/electronics.jpg'
      },
      {
        _id: 'clothing',
        name: 'Apparel',
        slug: 'clothing',
        productCount: getRealProductCount('clothing', products),
        description: 'Minimalist fashion',
        image: '/uploads/categories/clothing.jpg'
      },
      {
        _id: 'home',
        name: 'Home',
        slug: 'home',
        productCount: getRealProductCount('home', products),
        description: 'Modern living',
        image: '/uploads/categories/home.jpg'
      },
      {
        _id: 'books',
        name: 'Books',
        slug: 'books',
        productCount: getRealProductCount('books', products),
        description: 'Curated reads',
        image: '/uploads/categories/books.jpg'
      },
      {
        _id: 'sports',
        name: 'Sports',
        slug: 'sports',
        productCount: getRealProductCount('sports', products),
        description: 'Active lifestyle',
        image: '/uploads/categories/sports.jpg'
      },
      {
        _id: 'beauty',
        name: 'Beauty',
        slug: 'beauty',
        productCount: getRealProductCount('beauty', products),
        description: 'Clean beauty',
        image: '/uploads/categories/beauty.jpg'
      }
    ]
    
    return defaultCats.filter(cat => cat.productCount > 0)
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
      'electronics': 'Premium devices',
      'clothing': 'Minimalist fashion',
      'home': 'Modern living',
      'books': 'Curated reads',
      'sports': 'Active lifestyle',
      'beauty': 'Clean beauty',
      'fashion': 'Timeless style',
      'toys': 'Design-led toys',
      'automotive': 'Quality parts',
      'default': 'Curated collection'
    }
    
    const slug = category?.toLowerCase() || 'default'
    return descriptions[slug] || descriptions.default
  }

  const getCategoryIcon = (categorySlug) => {
    const slug = categorySlug?.toLowerCase() || 'default'
    return categoryIcons[slug] || categoryIcons.default
  }

  const getCategoryColor = (categorySlug) => {
    const slug = categorySlug?.toLowerCase() || 'default'
    return categoryColors[slug] || categoryColors.default
  }

  const formatProductCount = (count) => {
    if (count === 0) return 'No products'
    if (count === 1) return '1 product'
    return `${count} products`
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const handleCategoryClick = (category) => {
    const categorySlug = category.slug || 'default'
    if (categorySlug === 'all' || category.isAll) {
      navigate('/products')
    } else {
      navigate(`/products?category=${categorySlug}`)
    }
  }

  const renderProductCard = (product) => {
    if (!product || !product._id) {
      return <ProductCard product={product} />
    }
    
    return (
      <div 
        onClick={() => navigate(`/product/${product._id}`)}
        className="cursor-pointer transform transition-all duration-500 hover:scale-[1.02]"
      >
        <ProductCard product={product} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Carousel - Modern Design */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden bg-slate-950">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-full'
            }`}
          >
            {/* Background with overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-transparent z-10" />
            <div 
              className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-10000"
              style={{ 
                backgroundImage: `url(${slide.image})`,
                animation: index === currentSlide ? 'zoomSlow 10s ease-in-out' : 'none'
              }}
            />
            
            {/* Content */}
            <div className="relative z-20 h-full flex items-center">
              <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
                <div className="max-w-2xl">
                  {/* Badge */}
                  <div className="flex items-center gap-2 mb-8">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${slide.color} backdrop-blur-sm border border-white/10`}>
                      <span className="text-xs font-medium text-white">{slide.badge}</span>
                    </div>
                    <span className="text-sm text-slate-300">{slide.subtitle}</span>
                  </div>
                  
                  {/* Title */}
                  <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                    {slide.title}
                  </h1>
                  
                  {/* Description */}
                  <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-lg">{slide.description}</p>
                  
                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => navigate(slide.link)}
                      className="group px-8 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 flex items-center justify-center gap-2 text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-0.5"
                    >
                      <span>{slide.buttonText}</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      onClick={() => navigate('/products')}
                      className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                    >
                      View All
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 ${
                index === currentSlide
                  ? 'w-12 bg-white'
                  : 'w-3 bg-white/30 hover:bg-white/50'
              } h-1 rounded-full`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="absolute bottom-8 right-8 z-30 flex gap-3">
          <button
            onClick={prevSlide}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 group"
          >
            <ChevronLeft className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 group"
          >
            <ChevronRight className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </section>

      {/* Features Banner - Modern Grid */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group p-6 rounded-2xl bg-white hover:bg-slate-50 transition-all duration-300 border border-slate-100 hover:border-slate-200"
              >
                <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section - Modern Cards */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Curated Collections
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Discover premium collections tailored for modern living
            </p>
          </div>

          {loading.categories ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-white rounded-2xl p-6">
                    <div className="w-16 h-16 bg-slate-200 rounded-2xl mx-auto mb-4"></div>
                    <div className="h-4 bg-slate-200 rounded w-3/4 mx-auto mb-2"></div>
                    <div className="h-3 bg-slate-200 rounded w-1/2 mx-auto"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : categories.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {categories.map((category) => {
                const categorySlug = category.slug || 'default'
                
                return (
                  <button
                    key={`${category._id}-${category.productCount}`}
                    onClick={() => handleCategoryClick(category)}
                    className="group text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-2xl"
                  >
                    <div className="bg-white rounded-2xl p-6 transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1 border border-slate-100">
                      <div className={`w-16 h-16 ${getCategoryColor(categorySlug)} rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        {getCategoryIcon(categorySlug)}
                      </div>
                      <h3 className="font-semibold text-slate-900 text-base mb-1 text-center">
                        {category.name}
                      </h3>
                      <p className={`text-sm ${category.productCount > 0 ? 'text-green-600 font-medium' : 'text-slate-500'} text-center`}>
                        {formatProductCount(category.productCount)}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-12 h-12 text-slate-400" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-3">No Categories Available</h3>
              <p className="text-slate-600 text-lg max-w-md mx-auto mb-8">
                Categories will appear here once added.
              </p>
              <button
                onClick={() => navigate('/products')}
                className="px-8 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-300"
              >
                Browse All Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Products - Premium Layout */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-600 rounded-full text-sm font-medium mb-4">
                <Award className="w-4 h-4" />
                Editor's Pick
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                Featured Products
              </h2>
              <p className="text-lg text-slate-600">
                Hand-selected pieces that define modern excellence
              </p>
            </div>
            <button
              onClick={() => navigate('/products?featured=true')}
              className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium group text-lg"
            >
              <span>View all featured</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          {loading.products ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-slate-200 rounded-2xl aspect-square mb-6"></div>
                  <div className="h-4 bg-slate-200 rounded mb-3"></div>
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <div key={product._id}>
                  {renderProductCard(product)}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-12 h-12 text-slate-400" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-3">No Featured Products</h3>
              <p className="text-slate-600 text-lg max-w-md mx-auto mb-8">
                Check back soon for featured items.
              </p>
              <button
                onClick={() => navigate('/products')}
                className="px-8 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-300"
              >
                Browse All Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals - Minimal Design */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-full text-sm font-medium mb-4">
                <Clock className="w-4 h-4" />
                Just Arrived
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                New Arrivals
              </h2>
              <p className="text-lg text-slate-600">
                Fresh additions to our premium collection
              </p>
            </div>
            <button
              onClick={() => navigate('/products?sort=-createdAt')}
              className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium group text-lg"
            >
              <span>View all new</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          {loading.products ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-slate-200 rounded-2xl aspect-square mb-6"></div>
                  <div className="h-4 bg-slate-200 rounded mb-3"></div>
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : newArrivals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {newArrivals.map((product) => (
                <div key={product._id}>
                  {renderProductCard(product)}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">Check back soon for new arrivals!</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section - Premium */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-12 lg:p-20 text-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}></div>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Experience Premium Quality
              </h2>
              <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Join thousands who have elevated their shopping experience
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => navigate('/products')}
                  className="px-10 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-0.5"
                >
                  <span>Start Shopping</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-10 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Create Account
                </button>
              </div>
              
              {/* Trust Indicators */}
              <div className="mt-16 pt-8 border-t border-white/10">
                <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">10K+</div>
                    <div className="text-sm text-slate-400">Premium Products</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">98%</div>
                    <div className="text-sm text-slate-400">Satisfied Customers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">24/7</div>
                    <div className="text-sm text-slate-400">Customer Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home