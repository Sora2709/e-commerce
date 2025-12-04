import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Sustainability = () => {
  const [activeTab, setActiveTab] = useState('environment');
  const [hoveredMetric, setHoveredMetric] = useState(null);

  // Icon Components with premium styling
  const LeafIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  );

  const RecycleIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  );

  const HeartIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );

  const UsersIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-1.205a6 6 0 01-7.743 5.197" />
    </svg>
  );

  const CheckIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );

  const ChevronRight = () => (
    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );

  const environmentalInitiatives = [
    {
      title: "Carbon Neutral Shipping",
      description: "100% offset of shipping emissions through certified carbon credits",
      impact: "5,200 tons CO₂ offset annually",
      icon: LeafIcon,
      color: "emerald"
    },
    {
      title: "Sustainable Packaging",
      description: "100% recyclable and biodegradable packaging materials",
      impact: "85% plastic reduction in packaging",
      icon: RecycleIcon,
      color: "blue"
    },
    {
      title: "Renewable Energy",
      description: "Operations powered by 100% renewable energy",
      impact: "Equivalent to planting 15,000 trees annually",
      icon: LeafIcon,
      color: "green"
    },
    {
      title: "Circular Economy",
      description: "Product take-back and recycling programs",
      impact: "92% of returned products refurbished or recycled",
      icon: RecycleIcon,
      color: "purple"
    }
  ];

  const socialInitiatives = [
    {
      title: "Fair Wage Commitment",
      description: "Living wage guarantee for all employees and supply chain partners",
      impact: "25% above industry average wages",
      icon: UsersIcon,
      color: "orange"
    },
    {
      title: "Community Investment",
      description: "1% of annual revenue donated to environmental and social causes",
      impact: "$2.5M donated to date",
      icon: HeartIcon,
      color: "rose"
    },
    {
      title: "Supplier Diversity",
      description: "30% of suppliers from underrepresented groups",
      impact: "$15M spent with diverse suppliers",
      icon: UsersIcon,
      color: "indigo"
    },
    {
      title: "Employee Wellbeing",
      description: "Comprehensive health, wellness, and development programs",
      impact: "94% employee satisfaction rate",
      icon: HeartIcon,
      color: "teal"
    }
  ];

  const impactMetrics = [
    {
      category: "Environmental",
      metrics: [
        { label: "Carbon Emissions Reduced", value: "5,200", unit: "tons CO₂", change: "+15%", positive: true },
        { label: "Packaging Waste Reduced", value: "85", unit: "%", change: "+5%", positive: true },
        { label: "Renewable Energy Usage", value: "100", unit: "%", change: "0%", positive: true },
        { label: "Water Conservation", value: "1.2", unit: "M gallons", change: "+8%", positive: true }
      ]
    },
    {
      category: "Social",
      metrics: [
        { label: "Diverse Hiring", value: "42", unit: "%", change: "+7%", positive: true },
        { label: "Employee Retention", value: "94", unit: "%", change: "+2%", positive: true },
        { label: "Community Investment", value: "2.5", unit: "M $", change: "+25%", positive: true },
        { label: "Training Hours", value: "15,000", unit: "hours", change: "+12%", positive: true }
      ]
    }
  ];

  const sustainabilityGoals = [
    {
      year: "2024",
      goals: [
        "Achieve 100% carbon neutral operations",
        "Launch sustainable product certification program",
        "Reduce packaging waste by 90%",
        "Increase renewable energy to 100%"
      ],
      status: "on-track",
      progress: 75
    },
    {
      year: "2025",
      goals: [
        "Achieve zero waste to landfill",
        "Source 50% of materials from recycled content",
        "Implement circular economy program",
        "Reduce water usage by 30%"
      ],
      status: "planned",
      progress: 25
    },
    {
      year: "2030",
      goals: [
        "Achieve net-zero carbon emissions",
        "100% sustainable sourcing",
        "Become a certified B Corporation",
        "Create closed-loop product lifecycle"
      ],
      status: "long-term",
      progress: 10
    }
  ];

  const colorClasses = {
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
    green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
    rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200' },
    teal: { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-200' }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-100/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 mb-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-100">
              <LeafIcon />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight mb-4">
              Building a Sustainable Future
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're committed to creating positive environmental and social impact through every aspect of our business.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-gradient-to-br from-gray-900 to-emerald-900 rounded-3xl p-12 text-white shadow-2xl">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm mb-6">
              <LeafIcon className="text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Our Sustainability Promise</h2>
            <p className="text-xl text-emerald-100 leading-relaxed mb-8">
              We believe business can be a force for good. Our commitment goes beyond reducing our environmental footprint—it's about creating positive change for people, communities, and the planet.
            </p>
            <div className="flex items-center justify-center gap-2 text-emerald-200">
              <CheckIcon />
              <span className="font-medium">Net-zero carbon emissions by 2030</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit mx-auto">
          {[
            { id: 'environment', label: 'Environmental', icon: LeafIcon },
            { id: 'social', label: 'Social Impact', icon: UsersIcon },
            { id: 'metrics', label: 'Metrics', icon: RecycleIcon },
            { id: 'goals', label: 'Goals', icon: HeartIcon }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                onMouseEnter={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.classList.add('bg-white', 'shadow-sm', 'text-gray-800');
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.classList.remove('bg-white', 'shadow-sm', 'text-gray-800');
                  }
                }}
                className={`flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-900 shadow-md hover:shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        {/* Environmental Initiatives */}
        {activeTab === 'environment' && (
          <div className="space-y-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Environmental Initiatives</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our comprehensive approach to reducing environmental impact across all operations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {environmentalInitiatives.map((initiative, index) => {
                const Icon = initiative.icon;
                const colors = colorClasses[initiative.color];
                return (
                  <div 
                    key={index}
                    className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1"
                    onMouseEnter={() => setHoveredMetric(`env-${index}`)}
                    onMouseLeave={() => setHoveredMetric(null)}
                  >
                    <div className="flex items-start gap-4">
                      <div 
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          hoveredMetric === `env-${index}` 
                            ? `${colors.bg.replace('50', '100')} scale-110` 
                            : colors.bg
                        }`}
                      >
                        <Icon className={colors.text} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-gray-800 transition-colors">
                          {initiative.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">{initiative.description}</p>
                        <div className={`rounded-lg p-3 border ${colors.border} transition-all duration-300 ${
                          hoveredMetric === `env-${index}` ? 'bg-white' : ''
                        }`}>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${colors.text.replace('600', '500')}`} />
                            <span className="text-sm font-medium text-gray-700">
                              Impact: {initiative.impact}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Social Impact */}
        {activeTab === 'social' && (
          <div className="space-y-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Social Responsibility</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Building a better world through ethical practices and community investment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {socialInitiatives.map((initiative, index) => {
                const Icon = initiative.icon;
                const colors = colorClasses[initiative.color];
                return (
                  <div 
                    key={index}
                    className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1"
                    onMouseEnter={() => setHoveredMetric(`social-${index}`)}
                    onMouseLeave={() => setHoveredMetric(null)}
                  >
                    <div className="flex items-start gap-4">
                      <div 
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          hoveredMetric === `social-${index}` 
                            ? `${colors.bg.replace('50', '100')} scale-110` 
                            : colors.bg
                        }`}
                      >
                        <Icon className={colors.text} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-gray-800 transition-colors">
                          {initiative.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">{initiative.description}</p>
                        <div className={`rounded-lg p-3 border ${colors.border} transition-all duration-300 ${
                          hoveredMetric === `social-${index}` ? 'bg-white' : ''
                        }`}>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${colors.text.replace('600', '500')}`} />
                            <span className="text-sm font-medium text-gray-700">
                              Impact: {initiative.impact}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Impact Metrics */}
        {activeTab === 'metrics' && (
          <div className="space-y-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Impact Metrics</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Transparent measurement of our progress toward sustainability goals
              </p>
            </div>

            <div className="space-y-8">
              {impactMetrics.map((category, index) => (
                <div 
                  key={index}
                  className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                  onMouseEnter={() => setHoveredMetric(`category-${index}`)}
                  onMouseLeave={() => setHoveredMetric(null)}
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">{category.category} Impact</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {category.metrics.map((metric, mIndex) => (
                      <div 
                        key={mIndex}
                        className={`bg-gray-50 rounded-xl p-5 transition-all duration-300 ${
                          hoveredMetric === `metric-${index}-${mIndex}` ? 'bg-white shadow-lg -translate-y-1' : ''
                        }`}
                        onMouseEnter={() => setHoveredMetric(`metric-${index}-${mIndex}`)}
                        onMouseLeave={() => setHoveredMetric(null)}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="text-2xl font-bold text-gray-900">
                              {metric.value}<span className="text-lg text-gray-600"> {metric.unit}</span>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">{metric.label}</div>
                          </div>
                          <div className={`flex items-center gap-1 text-sm font-medium ${
                            metric.positive ? 'text-emerald-600' : 'text-rose-600'
                          }`}>
                            {metric.positive ? '↗' : '↘'}
                            {metric.change}
                          </div>
                        </div>
                        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-500 ${
                              metric.positive ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                            style={{ 
                              width: hoveredMetric === `metric-${index}-${mIndex}` 
                                ? `${Math.min(parseInt(metric.change) + 70, 100)}%` 
                                : `${Math.min(parseInt(metric.change) + 60, 100)}%` 
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Goals & Progress */}
        {activeTab === 'goals' && (
          <div className="space-y-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Goals & Progress</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Roadmap to a more sustainable future with measurable targets
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {sustainabilityGoals.map((goal, index) => (
                <div 
                  key={index}
                  className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  onMouseEnter={() => setHoveredMetric(`goal-${index}`)}
                  onMouseLeave={() => setHoveredMetric(null)}
                >
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{goal.year}</div>
                      <div className={`text-sm font-medium px-3 py-1 rounded-full mt-2 ${
                        goal.status === 'on-track' ? 'bg-emerald-100 text-emerald-800' :
                        goal.status === 'planned' ? 'bg-blue-100 text-blue-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {goal.status.replace('-', ' ').toUpperCase()}
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold transition-all duration-300 ${
                      hoveredMetric === `goal-${index}` ? 'scale-110' : ''
                    } ${
                      goal.status === 'on-track' ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' :
                      goal.status === 'planned' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                      'bg-gradient-to-br from-purple-500 to-purple-600'
                    }`}>
                      {goal.year.slice(2)}
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {goal.goals.map((item, gIndex) => (
                      <div key={gIndex} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                        </div>
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">
                        {goal.progress}% Complete
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${
                          goal.status === 'on-track' ? 'bg-emerald-500' :
                          goal.status === 'planned' ? 'bg-blue-500' :
                          'bg-purple-500'
                        }`}
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-gradient-to-br from-gray-900 to-emerald-900 rounded-3xl p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Join Our Sustainability Journey</h2>
              <p className="text-emerald-100 text-lg max-w-2xl mx-auto">
                Together, we can create a more sustainable future. Explore our initiatives and discover how you can contribute.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products?category=sustainable"
                className="group px-8 py-4 bg-white text-gray-900 font-medium rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                onMouseEnter={(e) => {
                  e.currentTarget.classList.add('shadow-lg', 'shadow-white/20');
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.classList.remove('shadow-lg', 'shadow-white/20');
                }}
              >
                <span>Shop Sustainable Products</span>
                <ChevronRight className="text-gray-900" />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 border-2 border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sustainability;