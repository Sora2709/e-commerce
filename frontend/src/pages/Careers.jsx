import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Careers = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    resume: null,
    coverLetter: '',
    portfolio: ''
  });
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll for subtle effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.offsetHeight - window.innerHeight;
      const scrollPercent = scrollTop / docHeight;
      setScrollProgress(scrollPercent);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Premium SVG Icons
  const BriefcaseIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  );

  const UsersIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  );

  const HeartIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  );

  const AcademicCapIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  );

  const LocationIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );

  const ClockIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const CurrencyDollarIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const ArrowRightIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );

  const SparklesIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );

  const jobCategories = [
    { id: 'all', name: 'All Roles', count: 12 },
    { id: 'tech', name: 'Engineering', count: 5 },
    { id: 'marketing', name: 'Marketing', count: 3 },
    { id: 'design', name: 'Design', count: 2 },
    { id: 'customer', name: 'Operations', count: 2 }
  ];

  const benefits = [
    {
      title: "Competitive Compensation",
      description: "Above-market salary and equity packages",
      icon: CurrencyDollarIcon
    },
    {
      title: "Health & Wellness",
      description: "Premium medical, dental, and vision coverage",
      icon: HeartIcon
    },
    {
      title: "Flexible Work",
      description: "Remote-first with flexible hours",
      icon: ClockIcon
    },
    {
      title: "Growth & Learning",
      description: "$5,000 annual professional development budget",
      icon: AcademicCapIcon
    },
    {
      title: "Team Culture",
      description: "Collaborative environment with regular offsites",
      icon: UsersIcon
    },
    {
      title: "Career Growth",
      description: "Clear progression paths and mentorship",
      icon: BriefcaseIcon
    }
  ];

  const jobOpenings = [
    {
      id: 1,
      title: "Senior Frontend Engineer",
      category: "tech",
      type: "Full-time",
      location: "Remote",
      salary: "$140K – $180K",
      experience: "5+ years",
      posted: "2 days ago",
      description: "Build intuitive, performant user interfaces for our e-commerce platform using modern React and TypeScript.",
      requirements: [
        "Expertise in React, TypeScript, and modern frontend tooling",
        "Experience with performance optimization and web vitals",
        "Strong understanding of UX/UI principles",
        "Experience mentoring junior engineers",
        "Familiarity with design systems"
      ]
    },
    {
      id: 2,
      title: "Product Designer",
      category: "design",
      type: "Full-time",
      location: "Remote",
      salary: "$100K – $140K",
      experience: "3+ years",
      posted: "1 week ago",
      description: "Design exceptional user experiences and contribute to our design system.",
      requirements: [
        "Portfolio demonstrating UX/UI excellence",
        "Expertise in Figma and prototyping",
        "Experience working with design systems",
        "Strong collaboration with engineering teams",
        "Data-driven design approach"
      ]
    },
    {
      id: 3,
      title: "Growth Marketing Lead",
      category: "marketing",
      type: "Full-time",
      location: "Remote",
      salary: "$95K – $135K",
      experience: "4+ years",
      posted: "3 days ago",
      description: "Drive customer acquisition and retention through innovative marketing strategies.",
      requirements: [
        "Proven track record in growth marketing",
        "Expertise in SEO, SEM, and social media",
        "Proficiency with analytics tools",
        "Experience with marketing automation",
        "Strong analytical skills"
      ]
    },
    {
      id: 4,
      title: "Customer Success Manager",
      category: "customer",
      type: "Full-time",
      location: "Remote",
      salary: "$70K – $90K",
      experience: "2+ years",
      posted: "1 week ago",
      description: "Build and maintain strong customer relationships to drive retention and growth.",
      requirements: [
        "Excellent communication skills",
        "Experience in customer success or account management",
        "Problem-solving mindset",
        "Technical aptitude",
        "Data analysis skills"
      ]
    },
    {
      id: 5,
      title: "Backend Engineer (Node.js)",
      category: "tech",
      type: "Full-time",
      location: "Remote",
      salary: "$140K – $190K",
      experience: "4+ years",
      posted: "5 days ago",
      description: "Design and build scalable backend systems for our e-commerce platform.",
      requirements: [
        "Deep expertise in Node.js and TypeScript",
        "Experience with distributed systems",
        "Knowledge of databases and data modeling",
        "AWS/GCP experience",
        "Strong system design skills"
      ]
    },
    {
      id: 6,
      title: "Content Strategist",
      category: "marketing",
      type: "Contract",
      location: "Remote",
      salary: "$60 – $80/hr",
      experience: "3+ years",
      posted: "2 weeks ago",
      description: "Develop and execute content strategy to drive engagement and conversion.",
      requirements: [
        "Proven content strategy experience",
        "Excellent writing and editing skills",
        "SEO expertise",
        "Data-driven approach",
        "Experience with content management"
      ]
    }
  ];

  const filteredJobs = activeCategory === 'all' 
    ? jobOpenings 
    : jobOpenings.filter(job => job.category === activeCategory);

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    console.log('Application submitted:', { job: selectedJob, formData });
    setShowApplicationForm(false);
    setSelectedJob(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      resume: null,
      coverLetter: '',
      portfolio: ''
    });
  };

  return (
    <div className="min-h-screen bg-white antialiased">
      {/* Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-0.5 bg-gray-100 z-50">
        <div 
          className="h-full bg-gradient-to-r from-gray-900 to-gray-700 transition-all duration-200"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-white" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-100 via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 mb-8 animate-in fade-in slide-in-from-top-5 duration-500">
              <SparklesIcon className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">We're hiring exceptional talent</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight mb-6">
              Build the future
              <span className="block text-gray-600 mt-2">of e-commerce</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto mb-12">
              Join a team of passionate individuals creating exceptional shopping experiences for millions worldwide. 
              We value creativity, ownership, and impact.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#openings"
                className="group relative px-8 py-4 text-base font-medium text-white bg-gray-900 rounded-xl hover:bg-gray-800 transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center gap-3">
                  Explore Open Roles
                  <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
              
              <Link
                to="/about"
                className="px-8 py-4 text-base font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-300 hover:border-gray-400 rounded-xl transition-all duration-200 hover:scale-[1.02]"
              >
                Learn About Our Culture
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "12+", label: "Open Roles", detail: "Across all teams" },
              { value: "50+", label: "Team Members", detail: "Global team" },
              { value: "98%", label: "Satisfaction", detail: "Employee rating" },
              { value: "Remote", label: "Work Model", detail: "Flexible locations" }
            ].map((stat, index) => (
              <div 
                key={index} 
                className="text-center group cursor-default"
              >
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 transition-all duration-300 group-hover:scale-105">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-gray-700 mb-1">{stat.label}</div>
                <div className="text-xs text-gray-500">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why join us
            </h2>
            <p className="text-lg text-gray-600">
              We're building more than just a company—we're creating an environment where exceptional people can do their best work.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={index} 
                  className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="openings" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Open positions
                </h2>
                <p className="text-lg text-gray-600">
                  Find your perfect role among our current opportunities
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {jobCategories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                      activeCategory === category.id
                        ? 'bg-gray-900 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{category.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        activeCategory === category.id 
                          ? 'bg-gray-700' 
                          : 'bg-gray-200'
                      }`}>
                        {category.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="space-y-4">
            {filteredJobs.map(job => (
              <div 
                key={job.id} 
                className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <BriefcaseIcon className="w-7 h-7 text-gray-900" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <h3 className="text-2xl font-semibold text-gray-900">{job.title}</h3>
                          <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                            {job.experience}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
                          <div className="flex items-center gap-2">
                            <LocationIcon />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <ClockIcon />
                            {job.type}
                          </div>
                        </div>
                        
                        <p className="text-gray-700 leading-relaxed mb-6">{job.description}</p>
                        
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.slice(0, 4).map((req, index) => (
                            <span 
                              key={index} 
                              className="px-3 py-1.5 bg-gray-50 text-gray-700 text-xs font-medium rounded-lg border border-gray-200"
                            >
                              {req.split(' ').slice(0, 3).join(' ')}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-start lg:items-end gap-6 min-w-[240px]">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900 mb-1">{job.salary}</div>
                      <div className="text-sm text-gray-500">Posted {job.posted}</div>
                    </div>
                    
                    <button
                      onClick={() => handleApplyClick(job)}
                      className="group/btn px-6 py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl w-full lg:w-auto"
                    >
                      <span className="flex items-center justify-center gap-3">
                        Apply Now
                        <ArrowRightIcon className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-24">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BriefcaseIcon className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">No positions available</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                We don't have any openings in this category right now. Check back soon or explore all roles.
              </p>
              <button
                onClick={() => setActiveCategory('all')}
                className="px-8 py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-all duration-200"
              >
                View All Positions
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our hiring process
            </h2>
            <p className="text-lg text-gray-600">
              Transparent, respectful, and designed to find the right fit for both of us.
            </p>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: 1,
                  title: "Initial Review",
                  description: "Application review within 48 hours",
                  time: "1-2 days"
                },
                {
                  step: 2,
                  title: "Intro Call",
                  description: "30-minute conversation with our team",
                  time: "30 min"
                },
                {
                  step: 3,
                  title: "Skills Assessment",
                  description: "Practical evaluation of your expertise",
                  time: "2-3 hours"
                },
                {
                  step: 4,
                  title: "Team Interviews",
                  description: "Meet your future colleagues",
                  time: "3-4 hours"
                }
              ].map((step, index) => (
                <div key={step.step} className="relative group">
                  <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-xl">
                    <div className="w-14 h-14 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl font-bold text-gray-900">{step.step}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{step.description}</p>
                    <div className="text-xs font-medium text-gray-500">{step.time}</div>
                  </div>
                  
                  {index < 3 && (
                    <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-gray-200 to-transparent">
                      <div className="h-full w-0 group-hover:w-full bg-gradient-to-r from-gray-300 to-gray-200 transition-all duration-1000 delay-200" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 md:p-16 text-center text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
            
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8">
                <SparklesIcon className="w-4 h-4" />
                <span className="text-sm font-medium">Let's build together</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to make an impact?
              </h2>
              
              <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
                If you don't see the perfect role but believe you can contribute to our mission, 
                we'd love to hear from you.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    setSelectedJob({ title: 'General Application' });
                    setShowApplicationForm(true);
                  }}
                  className="group relative px-8 py-4 text-base font-medium text-gray-900 bg-white rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-white to-gray-100 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative flex items-center gap-3">
                    Submit General Application
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
                
                <Link
                  to="/about"
                  className="px-8 py-4 text-base font-medium text-white hover:text-gray-200 bg-transparent border border-white/30 hover:border-white/50 rounded-xl backdrop-blur-sm transition-all duration-200"
                >
                  Learn About Culture
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {showApplicationForm && selectedJob && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => {
            setShowApplicationForm(false);
            setSelectedJob(null);
          }}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-8">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Apply for {selectedJob.title}</h2>
                  <p className="text-gray-600 mt-2">We're excited to learn more about you</p>
                </div>
                <button
                  onClick={() => {
                    setShowApplicationForm(false);
                    setSelectedJob(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            {/* Application Form */}
            <form onSubmit={handleSubmitApplication} className="p-8">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Full name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Email address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Phone number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Resume Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Resume/CV *
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-gray-400 transition-colors group/upload">
                    <input
                      type="file"
                      name="resume"
                      onChange={handleInputChange}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      id="resume-upload"
                      required
                    />
                    <label htmlFor="resume-upload" className="cursor-pointer">
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4 group-hover/upload:scale-110 transition-transform">
                          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                        </div>
                        <p className="text-sm font-medium text-gray-700 mb-1">
                          {formData.resume ? formData.resume.name : 'Upload resume'}
                        </p>
                        <p className="text-xs text-gray-500">PDF, DOC, DOCX • Max 5MB</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Cover Letter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Cover letter <span className="text-gray-500 font-normal">(optional)</span>
                  </label>
                  <textarea
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    placeholder="Tell us what excites you about this role and why you'd be a great fit..."
                    rows={5}
                    className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400 resize-none"
                  />
                </div>

                {/* Portfolio */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Portfolio, GitHub, or LinkedIn URL
                    <span className="text-gray-500 font-normal ml-1">(optional)</span>
                  </label>
                  <input
                    type="url"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleInputChange}
                    placeholder="https://"
                    className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Form Actions */}
                <div className="pt-8 border-t border-gray-200">
                  <div className="flex items-start gap-3 mb-8">
                    <input
                      type="checkbox"
                      id="privacy"
                      required
                      className="mt-1 rounded focus:ring-gray-900"
                    />
                    <label htmlFor="privacy" className="text-sm text-gray-600">
                      I agree to the processing of my personal data according to the Privacy Policy.
                    </label>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                    >
                      Submit Application
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowApplicationForm(false);
                        setSelectedJob(null);
                      }}
                      className="px-8 py-4 text-gray-700 font-medium rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;