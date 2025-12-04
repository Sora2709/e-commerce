import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Newspaper,
  Camera,
  Download,
  Calendar,
  Users,
  Building,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Sparkles,
  Award,
  TrendingUp,
  Globe,
  Package,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  FileText,
  Image,
  UserCircle,
  BarChart
} from 'lucide-react';

const Press = () => {
  const [activeTab, setActiveTab] = useState('releases');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [email, setEmail] = useState('');

  const tabs = [
    { id: 'releases', name: 'Press Releases', icon: Newspaper },
    { id: 'coverage', name: 'Media Coverage', icon: Camera },
    { id: 'mediakit', name: 'Media Kit', icon: Download },
    { id: 'contacts', name: 'Press Contacts', icon: Users }
  ];

  const pressReleases = [
    {
      id: 1,
      title: "TechShop Raises $50M Series B Led by Sequoia Capital",
      date: "January 15, 2024",
      category: "Funding",
      excerpt: "Leading e-commerce platform announces $50 million in Series B funding to accelerate product development and international expansion into new markets.",
      link: "#",
      featured: true,
      stats: ["$50M Raised", "Sequoia Capital Lead", "Series B Round"]
    },
    {
      id: 2,
      title: "AI-Powered Shopping Assistant Launch",
      date: "December 10, 2023",
      category: "Product Launch",
      excerpt: "Introducing ShopAI - our intelligent assistant that delivers personalized recommendations through advanced machine learning algorithms.",
      link: "#",
      stats: ["AI Assistant", "Personalized Experience", "Beta Launch"]
    },
    {
      id: 3,
      title: "Partnership with EcoPack for Sustainable Packaging",
      date: "November 22, 2023",
      category: "Sustainability",
      excerpt: "Collaboration to reduce packaging waste by 50% across all shipments through innovative biodegradable materials.",
      link: "#",
      stats: ["50% Waste Reduction", "Biodegradable Materials", "2024 Target"]
    },
    {
      id: 4,
      title: "Former Google Executive Joins as CTO",
      date: "October 5, 2023",
      category: "Leadership",
      excerpt: "Sarah Chen brings 15 years of experience from Google to lead our technology strategy and platform development.",
      link: "#",
      stats: ["Google Experience", "15 Years Industry", "New CTO"]
    },
    {
      id: 5,
      title: "European Market Expansion",
      date: "September 18, 2023",
      category: "Expansion",
      excerpt: "Launching operations in Germany, France, and Spain with localized experiences and dedicated support teams.",
      link: "#",
      stats: ["3 New Markets", "Localized Support", "EU Launch"]
    },
    {
      id: 6,
      title: "Top Workplace 2023 Recognition",
      date: "August 30, 2023",
      category: "Award",
      excerpt: "Named one of the best places to work in technology by Glassdoor and Built In awards committee.",
      link: "#",
      stats: ["Glassdoor Award", "Top Workplace", "Built In Recognition"]
    }
  ];

  const mediaCoverage = [
    {
      id: 1,
      outlet: "TechCrunch",
      title: "Revolutionizing E-commerce with AI",
      date: "January 20, 2024",
      logo: "TC",
      gradient: "from-orange-500 to-red-500",
      link: "#",
      type: "Featured Article",
      readTime: "5 min"
    },
    {
      id: 2,
      outlet: "Forbes",
      title: "The Future of Digital Commerce",
      date: "January 12, 2024",
      logo: "F",
      gradient: "from-blue-600 to-indigo-600",
      link: "#",
      type: "Cover Story",
      readTime: "8 min"
    },
    {
      id: 3,
      outlet: "Bloomberg",
      title: "$50M Funding Round Analysis",
      date: "January 16, 2024",
      logo: "B",
      gradient: "from-emerald-500 to-green-500",
      link: "#",
      type: "Business Report",
      readTime: "4 min"
    },
    {
      id: 4,
      outlet: "The Wall Street Journal",
      title: "300% Growth in E-commerce",
      date: "December 5, 2023",
      logo: "WSJ",
      gradient: "from-slate-700 to-slate-900",
      link: "#",
      type: "Market Analysis",
      readTime: "6 min"
    },
    {
      id: 5,
      outlet: "Wired",
      title: "Inside the AI Shopping Revolution",
      date: "November 28, 2023",
      logo: "W",
      gradient: "from-violet-500 to-purple-500",
      link: "#",
      type: "Technology Feature",
      readTime: "10 min"
    },
    {
      id: 6,
      outlet: "Business Insider",
      title: "Building a Billion-Dollar Platform",
      date: "October 15, 2023",
      logo: "BI",
      gradient: "from-pink-500 to-rose-500",
      link: "#",
      type: "Company Profile",
      readTime: "7 min"
    }
  ];

  const mediaKitItems = [
    {
      id: 1,
      title: "Logo Pack",
      description: "High-resolution logos in all formats",
      size: "45 MB",
      icon: FileText,
      gradient: "from-blue-500 to-cyan-500",
      files: ["SVG", "PNG", "EPS", "PDF"],
      includes: "All logo variants"
    },
    {
      id: 2,
      title: "Brand Guidelines",
      description: "Complete brand identity system",
      size: "18 MB",
      icon: Shield,
      gradient: "from-purple-500 to-violet-500",
      files: ["Brand Book", "Color Guide", "Typography"],
      includes: "Usage guidelines"
    },
    {
      id: 3,
      title: "Product Images",
      description: "High-quality product screenshots",
      size: "120 MB",
      icon: Image,
      gradient: "from-emerald-500 to-green-500",
      files: ["Desktop", "Mobile", "Dashboard"],
      includes: "App screenshots"
    },
    {
      id: 4,
      title: "Team Assets",
      description: "Leadership photos and bios",
      size: "85 MB",
      icon: UserCircle,
      gradient: "from-amber-500 to-orange-500",
      files: ["Team Photos", "Exec Bios", "Office"],
      includes: "Professional shots"
    },
    {
      id: 5,
      title: "Company Facts",
      description: "Key metrics and milestones",
      size: "3 MB",
      icon: BarChart,
      gradient: "from-rose-500 to-pink-500",
      files: ["Fact Sheet", "Timeline", "Metrics"],
      includes: "Latest stats"
    },
    {
      id: 6,
      title: "Press Templates",
      description: "Release templates and examples",
      size: "12 MB",
      icon: Newspaper,
      gradient: "from-indigo-500 to-blue-500",
      files: ["Templates", "Examples", "Style Guide"],
      includes: "Writing guidelines"
    }
  ];

  const pressContacts = [
    {
      id: 1,
      name: "Jennifer Martinez",
      title: "Head of Communications",
      email: "press@techshop.com",
      phone: "+1 (555) 123-4567",
      focus: "Media Relations, Announcements",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "PR Director",
      email: "pr@techshop.com",
      phone: "+1 (555) 987-6543",
      focus: "Product Launches, Interviews",
      gradient: "from-emerald-500 to-green-500"
    },
    {
      id: 3,
      name: "Sarah Johnson",
      title: "Corporate Communications",
      email: "corpcomms@techshop.com",
      phone: "+1 (555) 456-7890",
      focus: "Executive Comms, Speaking",
      gradient: "from-purple-500 to-violet-500"
    }
  ];

  const companyFacts = [
    { label: "Founded", value: "2018", icon: Calendar },
    { label: "Headquarters", value: "San Francisco", icon: Building },
    { label: "Team Size", value: "250+", icon: Users },
    { label: "Customers", value: "2M+", icon: Globe },
    { label: "Countries", value: "50+", icon: TrendingUp },
    { label: "Revenue", value: "$150M+", icon: Award },
    { label: "Products", value: "500K+", icon: Package },
    { label: "Funding", value: "$85M", icon: Shield }
  ];

  const handleDownloadMediaKit = (item) => {
    setSelectedMedia(item);
    setTimeout(() => setSelectedMedia(null), 1500);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white mb-6">
              <Sparkles className="w-4 h-4" />
              Press & Media
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Building the Future of Commerce
            </h1>
            
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Latest news, media resources, and insights about TechShop's journey to redefine e-commerce.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#releases"
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all shadow-lg hover:shadow-xl"
              >
                View Latest News
              </a>
              <button
                onClick={() => setActiveTab('mediakit')}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20"
              >
                Media Resources
              </button>
              <Link
                to="/about"
                className="px-6 py-3 bg-transparent text-white font-semibold rounded-xl hover:bg-white/10 transition-all border border-white/20"
              >
                Our Story →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Company Facts */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">By the Numbers</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Key metrics that showcase our growth and impact in the e-commerce space.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {companyFacts.map((fact, index) => {
              const Icon = fact.icon;
              return (
                <div key={index} className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-slate-900 mb-1">{fact.value}</div>
                      <div className="text-sm text-slate-600">{fact.label}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-2 mb-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-3 rounded-xl font-medium flex items-center gap-2 transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* Press Releases Tab */}
          {activeTab === 'releases' && (
            <div>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                    <Newspaper className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Press Releases</h2>
                    <p className="text-slate-600">Official announcements and company news</p>
                  </div>
                </div>

                {/* Featured Release */}
                {pressReleases.find(r => r.featured) && (
                  <div className="mb-12">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 lg:p-12">
                      <div className="absolute inset-0 bg-grid-white/10" />
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                          <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium rounded-full">
                            Featured
                          </span>
                          <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full">
                            {pressReleases.find(r => r.featured).category}
                          </span>
                        </div>
                        
                        <h3 className="text-3xl font-bold text-white mb-6">
                          {pressReleases.find(r => r.featured).title}
                        </h3>
                        
                        <p className="text-slate-300 text-lg mb-8 max-w-3xl">
                          {pressReleases.find(r => r.featured).excerpt}
                        </p>
                        
                        <div className="flex flex-wrap gap-3 mb-8">
                          {pressReleases.find(r => r.featured).stats?.map((stat, index) => (
                            <div key={index} className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white text-sm">
                              {stat}
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <button className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                            Read Full Release
                            <ArrowRight className="w-5 h-5" />
                          </button>
                          <button className="px-6 py-3 bg-transparent border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
                            Download PDF
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* All Releases */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {pressReleases
                    .filter(release => !release.featured)
                    .map(release => (
                      <div key={release.id} className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-center justify-between mb-6">
                          <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full">
                            {release.category}
                          </span>
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Calendar className="w-4 h-4" />
                            {release.date}
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                          {release.title}
                        </h3>
                        
                        <p className="text-slate-600 text-sm mb-6">
                          {release.excerpt}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mb-6">
                          {release.stats?.map((stat, index) => (
                            <div key={index} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg">
                              {stat}
                            </div>
                          ))}
                        </div>
                        
                        <button className="text-blue-500 hover:text-blue-600 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                          Read More
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Media Coverage Tab */}
          {activeTab === 'coverage' && (
            <div>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Media Coverage</h2>
                    <p className="text-slate-600">Recent features and articles about TechShop</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {mediaCoverage.map(coverage => (
                    <div key={coverage.id} className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                      <div className="flex items-start gap-4 mb-6">
                        <div className={`w-14 h-14 bg-gradient-to-r ${coverage.gradient} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>
                          {coverage.logo}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-slate-900">{coverage.outlet}</h3>
                            <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg">
                              {coverage.type}
                            </span>
                          </div>
                          <p className="text-slate-700 text-sm">{coverage.title}</p>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Calendar className="w-4 h-4" />
                            {coverage.date}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Clock className="w-4 h-4" />
                            {coverage.readTime}
                          </div>
                        </div>
                        <a
                          href={coverage.link}
                          className="text-blue-500 hover:text-blue-600 font-semibold text-sm flex items-center gap-2"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Read
                          <ChevronRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Outlets */}
              <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-8 text-center">Featured In</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                  {mediaCoverage.slice(0, 6).map((coverage, index) => (
                    <div key={index} className="text-center group">
                      <div className={`w-16 h-16 bg-gradient-to-r ${coverage.gradient} rounded-2xl flex items-center justify-center mx-auto mb-3 text-white font-bold text-xl group-hover:scale-110 transition-transform duration-300`}>
                        {coverage.logo}
                      </div>
                      <div className="text-sm font-medium text-slate-900">{coverage.outlet}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Media Kit Tab */}
          {activeTab === 'mediakit' && (
            <div>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center">
                    <Download className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Media Resources</h2>
                    <p className="text-slate-600">Download official assets and brand materials</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mediaKitItems.map(item => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className={`w-12 h-12 bg-gradient-to-r ${item.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        
                        <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                        <p className="text-slate-600 text-sm mb-4">{item.description}</p>
                        
                        <div className="mb-6">
                          <h4 className="text-sm font-medium text-slate-900 mb-2">Includes:</h4>
                          <div className="flex flex-wrap gap-2">
                            {item.files.map((file, index) => (
                              <span key={index} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded">
                                {file}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-500">{item.size}</span>
                          <button
                            onClick={() => handleDownloadMediaKit(item)}
                            disabled={selectedMedia?.id === item.id}
                            className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${
                              selectedMedia?.id === item.id
                                ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white'
                                : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:opacity-90'
                            }`}
                          >
                            <Download className="w-4 h-4" />
                            {selectedMedia?.id === item.id ? 'Downloading...' : 'Download'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Guidelines */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Media Guidelines</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      Do's
                    </h4>
                    <ul className="space-y-3">
                      {[
                        "Use logos with proper spacing",
                        "Credit TechShop for statistics",
                        "Use approved brand colors",
                        "Include attribution for images",
                        "Link to official sources"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </div>
                          <span className="text-slate-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-red-600">
                      <XCircle className="w-5 h-5" />
                      Don'ts
                    </h4>
                    <ul className="space-y-3">
                      {[
                        "Alter or modify logos",
                        "Use outdated information",
                        "Change brand colors",
                        "Use unapproved photos",
                        "Misrepresent statistics"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <XCircle className="w-4 h-4 text-red-600" />
                          </div>
                          <span className="text-slate-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Press Contacts Tab */}
          {activeTab === 'contacts' && (
            <div>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Press Contacts</h2>
                    <p className="text-slate-600">Our communications team is ready to assist</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  {pressContacts.map(contact => (
                    <div key={contact.id} className="bg-white rounded-2xl border border-slate-200 p-6">
                      <div className={`w-16 h-16 bg-gradient-to-r ${contact.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold`}>
                        {contact.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      
                      <div className="text-center mb-6">
                        <h3 className="font-bold text-slate-900 mb-1">{contact.name}</h3>
                        <p className="text-slate-600 text-sm">{contact.title}</p>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                            <Mail className="w-4 h-4" />
                            Email
                          </div>
                          <a href={`mailto:${contact.email}`} className="text-blue-500 hover:text-blue-600 font-medium">
                            {contact.email}
                          </a>
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                            <Phone className="w-4 h-4" />
                            Phone
                          </div>
                          <a href={`tel:${contact.phone}`} className="text-slate-700 font-medium">
                            {contact.phone}
                          </a>
                        </div>
                        
                        <div>
                          <div className="text-sm text-slate-500 mb-1">Focus Areas</div>
                          <p className="text-slate-700 text-sm">{contact.focus}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* General Contact */}
                <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-6">General Inquiries</h3>
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Mail className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 mb-2">Email</h4>
                            <a href="mailto:press@techshop.com" className="text-blue-500 hover:text-blue-600 text-lg">
                              press@techshop.com
                            </a>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Phone className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 mb-2">Phone</h4>
                            <a href="tel:+15551234567" className="text-slate-700 text-lg">
                              +1 (555) 123-4567
                            </a>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 mb-2">Office</h4>
                            <p className="text-slate-700">
                              TechShop HQ<br />
                              123 Innovation Drive<br />
                              San Francisco, CA 94107
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="bg-white rounded-xl p-6 h-full">
                        <h4 className="font-bold text-slate-900 mb-4">Response Times</h4>
                        <div className="space-y-4">
                          {[
                            { level: "Urgent", time: "2 hours", color: "bg-green-500" },
                            { level: "Standard", time: "24 hours", color: "bg-blue-500" },
                            { level: "Weekend", time: "Monday", color: "bg-slate-400" }
                          ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-slate-700">{item.level}</span>
                              <div className="flex items-center gap-3">
                                <span className="text-slate-700 font-medium">{item.time}</span>
                                <div className={`w-3 h-3 ${item.color} rounded-full`} />
                              </div>
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-slate-500 mt-6">
                          PST business hours: Monday-Friday, 9AM-5PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Newsletter */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl overflow-hidden">
          <div className="px-8 py-12 lg:p-16">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white mb-6">
                <Newspaper className="w-4 h-4" />
                Stay Updated
              </div>
              
              <h2 className="text-3xl font-bold text-white mb-4">
                Subscribe to Press Updates
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                Get press releases, company announcements, and media updates directly to your inbox.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="max-w-lg mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-6 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all shadow-lg hover:shadow-xl"
                  >
                    Subscribe
                  </button>
                </div>
                <p className="text-slate-400 text-sm mt-4">
                  Unsubscribe anytime. We respect your privacy.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Press;