import { Link } from 'react-router-dom';
import { Zap, Shield, Rocket, ArrowRight, CheckCircle, Users, TrendingUp, Code } from 'lucide-react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';
import { useState, useEffect } from 'react';

export default function Home() {
  useScrollReveal();
  useParallax();
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  
  const heroImages = [
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&auto=format&fit=crop&q=80'
  ];

  // Auto-cycle hero images every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 10000);
    
    return () => clearInterval(interval);
  }, []);
  
  const features = [
    {
      icon: Zap,
      category: 'Features',
      title: 'Lightning Fast',
      description: 'Reliable performance for all use cases.',
      fullDescription: 'Fast load times and smooth interactions for most scenarios. We focus on practical optimizations to keep things responsive without over‑engineering.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop',
      highlights: ['Quick load times', 'Efficient rendering', 'CDN support', 'Edge options']
    },
    {
      icon: Shield,
      category: 'Features',
      title: 'Enterprise Security',
      description: 'Modern encryption and security best practices to help protect your data.',
      fullDescription: 'We follow sensible security practices across the stack — including encryption at rest and secure API endpoints — to help keep your information protected.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&auto=format&fit=crop',
      highlights: ['AES-256 encryption', 'Access controls', '2FA support', 'Regular reviews']
    },
    {
      icon: Rocket,
      category: 'Solutions',
      title: 'Scale Infinitely',
      description: 'Built on cloud infrastructure that scales with your needs.',
      fullDescription: 'As usage grows, we scale with managed cloud services and sensible defaults. The goal is predictable performance without unnecessary complexity.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop',
      highlights: ['Auto-scaling (where supported)', 'Load balancing', 'Global CDN', 'Modular services']
    },
    {
      icon: Code,
      category: 'Solutions',
      title: 'Easy Integration',
      description: 'APIs and SDKs that integrate with common tools.',
      fullDescription: 'We provide flexible APIs, webhooks, and clear docs so you can connect to your stack with minimal friction.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop',
      highlights: ['APIs', 'Multiple SDKs', 'Webhooks', 'Clear documentation']
    },
    {
      icon: Users,
      category: 'Software Services',
      title: 'Team Collaboration',
      description: 'Collaboration features to help teams stay in sync.',
      fullDescription: 'We build features that match how your team works, keeping the codebase maintainable and ready to grow.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop',
      highlights: ['Real-time sync', 'Role management', 'Activity tracking', 'Notifications']
    },
    {
      icon: TrendingUp,
      category: 'Software Services',
      title: 'Analytics & Insights',
      description: 'Practical analytics to monitor performance and usage.',
      fullDescription: 'We add reporting that fits your product today and grows over time — so you can make informed decisions without heavy overhead.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop',
      highlights: ['Custom dashboards', 'Real-time metrics', 'Export reports', 'Trend forecasts']
    },
  ];

  const engagements = [
    {
      name: 'Sprint Build',
      description: '2–4 week focused delivery for a feature or MVP slice.',
      points: ['Scoped deliverables', 'Design + build', 'QA + handover'],
      cta: 'Book Sprint',
    },
    {
      name: 'Full Project',
      description: 'End-to-end product delivery with milestones.',
      points: ['Discovery + design', 'Build + testing', 'Launch + support'],
      cta: 'Start Project',
      popular: true,
    },
    {
      name: 'Maintenance',
      description: 'Ongoing updates, monitoring, and improvements.',
      points: ['Monthly updates', 'Performance & security', 'Roadmap iteration'],
      cta: 'Discuss Maintenance',
    },
  ];

  const faqs = [
    {
      question: 'How do project payments work?',
      answer: 'We structure payments by milestones or sprints. Typically: 30% upfront, 40% at mid-point, 30% on delivery. Flexible terms available for long-term engagements.',
    },
    {
      question: 'What if project requirements change mid-way?',
      answer: 'We embrace agile flexibility. Change requests are scoped and estimated separately, with transparent pricing. We prioritize high-impact adjustments and adjust timelines accordingly.',
    },
    {
      question: 'Who owns the IP and code?',
      answer: 'You own 100% of the code and IP upon final payment. We deliver full source, documentation, and deployment guides. No vendor lock-in.',
    },
    {
      question: 'What does ongoing maintenance include?',
      answer: 'Monthly maintenance covers bug fixes, security patches, dependency updates, performance monitoring, and minor feature tweaks. Major features are scoped separately.',
    },
    {
      question: 'What are your SLAs for support?',
      answer: 'Critical issues: 4-hour response, 24-hour resolution target. Non-critical: 24-hour response, 72-hour resolution. We provide monthly health reports and proactive recommendations.',
    },
  ];

  const stats = [
    { value: '50K+', label: 'Active Users' },
    { value: '99.9%', label: 'Uptime' },
    { value: '24/7', label: 'Support' },
    { value: '150+', label: 'Countries' },
  ];

  return (
    <div className="animated-bg">
      {/* Hero Image Carousel */}
      <section className="relative overflow-hidden pt-20">
        <div className="relative w-full h-[420px] md:h-[500px] lg:h-[560px] fade-in-up">
          <div className="absolute inset-0 w-full h-full">
            {heroImages.map((image, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
                  currentHeroImage === idx ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img 
                  src={image}
                  alt={`Dashboard ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-gradient-start/30 to-gradient-end/30"></div>
              </div>
            ))}
          </div>
          
          {/* Image indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentHeroImage(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentHeroImage === idx ? 'w-8 bg-gradient-start' : 'w-2 bg-neutral-03/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section with Tabs */}
      <section id="features" className="bg-white/80 dark:bg-neutral-04/30 backdrop-blur-sm section-y">
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-base font-semibold leading-7 text-white bg-gradient-to-r from-[#551027] to-[#551027] dark:bg-gradient-01 inline-block px-4 py-1 rounded-full transition-all duration-300">Everything you need</h2>
            <p className="mt-2 heading-lg gradient-text font-display">
              Powerful features for modern teams
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-3">
              {features.map((feature, idx) => (
                <button 
                  key={feature.title} 
                  onClick={() => setActiveFeature(idx)}
                  className={`w-full text-left card group transition-all duration-300 fade-in-up ${activeFeature === idx ? 'ring-2 ring-gradient-start shadow-glow' : ''}`} 
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#551027] to-[#551027] dark:bg-gradient-01 text-white dark:text-neutral-01 transition-all duration-300 group-hover:shadow-dot group-hover:scale-110">
                      <feature.icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                    </div>
                    <div>
                      <div className="font-semibold gradient-text transition-colors duration-300">{feature.title}</div>
                      <div className="text-sm text-gray-700 dark:text-neutral-03 transition-colors duration-300 group-hover:text-[#551027] dark:group-hover:text-gradient-start">{feature.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="lg:col-span-2">
              <div className="relative">
                {/* Navigation Arrows */}
                <button
                  onClick={() => setActiveFeature((activeFeature - 1 + features.length) % features.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-neutral-04/80 backdrop-blur-sm border border-neutral-03/20 flex items-center justify-center transition-all duration-300 hover:bg-gradient-01 hover:border-gradient-start hover:scale-110 hover:shadow-glow"
                >
                  <ArrowRight className="h-5 w-5 text-white rotate-180" />
                </button>
                <button
                  onClick={() => setActiveFeature((activeFeature + 1) % features.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-neutral-04/80 backdrop-blur-sm border border-neutral-03/20 flex items-center justify-center transition-all duration-300 hover:bg-gradient-01 hover:border-gradient-start hover:scale-110 hover:shadow-glow"
                >
                  <ArrowRight className="h-5 w-5 text-white" />
                </button>

                <div className="card p-0 group transition-all duration-500 hover:shadow-glow fade-in-up" style={{animationDelay: '0.3s'}}>
                  <div className="aspect-video rounded-lg overflow-hidden border border-neutral-03/10 relative">
                    <img 
                      src={features[activeFeature].image}
                      alt={features[activeFeature].title}
                      className="img-fit transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-gradient-start/20 to-gradient-end/20"></div>
                  </div>
                  
                  <div className="p-8">
                    <div className="text-xs font-semibold text-accent-01 uppercase tracking-wider mb-2">
                      {features[activeFeature].category}
                    </div>
                    <h3 className="text-2xl font-bold gradient-text mb-4">
                      {features[activeFeature].title}
                    </h3>
                    <p className="text-gray-700 dark:text-neutral-03 leading-relaxed mb-6">
                      {features[activeFeature].fullDescription}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {features[activeFeature].highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-accent-01 flex-shrink-0" />
                          <span className="text-gray-800 dark:text-neutral-02">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Grid */}
      <section className="bg-gradient-to-b from-neutral-04/10 to-transparent section-y relative overflow-hidden">
        <div className="absolute inset-0 opacity-8">
          <img 
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&auto=format&fit=crop" 
            alt="Tech Integration" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mx-auto max-w-7xl container-px relative z-10">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="heading-lg font-display text-white dark:text-white" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8), -1px -1px 2px rgba(0,0,0,0.6)'}}>Works with your stack</h2>
            <p className="mt-4 text-lg sm:text-xl text-white dark:text-white" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), -1px -1px 2px rgba(0,0,0,0.6)'}}>Connect instantly to tools you already use.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "React", icon: "bi-filetype-jsx" },
              { name: "Node.js", icon: "bi-braces" },
              { name: "Docker", icon: "bi-box-seam" },
              { name: "Stripe", icon: "bi-stripe" },
              { name: "Kubernetes", icon: "bi-bezier2" },
              { name: "Firebase", icon: "bi-fire" },
              { name: "AWS", icon: "bi-cloud" },
              { name: "TypeScript", icon: "bi-file-earmark-code" },
              { name: "MongoDB", icon: "bi-database" },
              { name: "Shopify", icon: "bi-shop" },
              { name: "Slack", icon: "bi-slack" },
              { name: "PostgreSQL", icon: "bi-database-fill-gear" }
            ].map((item) => (
              <div key={item.name} className="card text-center group transition-all duration-300 hover:scale-105 hover:shadow-glow scroll-reveal">
                <div className="h-12 w-12 mx-auto rounded-xl bg-gradient-01 backdrop-blur-sm transition-all duration-300 group-hover:shadow-dot group-hover:rotate-6 flex items-center justify-center">
                  <i className={`${item.icon} text-2xl text-neutral-01`}></i>
                </div>
                <div className="mt-3 text-sm font-semibold gradient-text transition-colors duration-300">{item.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-y bg-gray-50 dark:bg-neutral-04/20">
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">Why Areiva</h2>
            <p className="lead text-gray-800 dark:text-neutral-03">
              Work with seasoned professionals who truly understand your domain
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card card-hover text-center scroll-reveal">
              <div className="h-12 w-12 mx-auto mb-4 rounded-xl bg-gradient-01 backdrop-blur-sm flex items-center justify-center">
                <i className="bi bi-rocket-takeoff text-2xl text-white dark:text-neutral-01"></i>
              </div>
              <h3 className="text-xl font-bold gradient-text mb-3">Launch Faster</h3>
              <p className="text-gray-700 dark:text-neutral-03">
                Get your MVP to market quickly with our agile development approach and proven frameworks
              </p>
            </div>
            <div className="card card-hover text-center scroll-reveal">
              <div className="h-12 w-12 mx-auto mb-4 rounded-xl bg-gradient-01 backdrop-blur-sm flex items-center justify-center">
                <i className="bi bi-lightbulb text-2xl text-neutral-01"></i>
              </div>
              <h3 className="text-xl font-bold gradient-text mb-3">Startup-Focused</h3>
              <p className="text-gray-700 dark:text-neutral-03">
                We understand the unique challenges of startups and work within your budget and timeline
              </p>
            </div>
            <div className="card card-hover text-center scroll-reveal">
              <div className="h-12 w-12 mx-auto mb-4 rounded-xl bg-gradient-01 backdrop-blur-sm flex items-center justify-center">
                <i className="bi bi-wrench text-2xl text-neutral-01"></i>
              </div>
              <h3 className="text-xl font-bold gradient-text mb-3">Full Stack Support</h3>
              <p className="text-gray-700 dark:text-neutral-03">
                From concept to deployment, we handle everything so you can focus on growing your business
              </p>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal-left">
              <h3 className="text-2xl font-bold gradient-text mb-6">Ahead of the curve with AI/ML</h3>
              <p className="text-gray-700 dark:text-neutral-03 mb-4">
                We've developed AI chatbots, AI/ML big data and image analytics platforms, AI-powered QA tools, and more.
              </p>
              <p className="text-gray-700 dark:text-neutral-03">
                We can help you stay competitive with cutting-edge AI solutions tailored to your business needs.
              </p>
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden scroll-reveal-right shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop" 
                alt="Data Analytics Dashboard" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-gradient-start/30 to-gradient-end/30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Specific Application */}
      <section className="section-y bg-gray-50 dark:bg-neutral-04/20">
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">Industry Specific Application</h2>
            <p className="lead text-gray-800 dark:text-neutral-03">Practical solutions tailored to common sectors.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Healthcare',
                img: 'https://images.unsplash.com/photo-1586773860418-d3728f21138a?w=600&auto=format&fit=crop&q=80',
                blurb: 'HIPAA-minded workflows, patient portals, analytics, and secure integrations.'
              },
              {
                name: 'Education',
                img: 'https://images.unsplash.com/photo-1517520287167-4bbf64a00d66?w=600&auto=format&fit=crop&q=80',
                blurb: 'Learning tools, dashboards, and collaboration that support students and staff.'
              },
              {
                name: 'Finance',
                img: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&auto=format&fit=crop&q=80',
                blurb: 'Reporting, approvals, and integrations with a focus on security and auditability.'
              },
              {
                name: 'Retail',
                img: 'https://images.unsplash.com/photo-1521335629791-ce4aec67dd49?w=600&auto=format&fit=crop&q=80',
                blurb: 'Product catalogs, checkout flows, and inventory sync across channels.'
              },
              {
                name: 'Manufacturing',
                img: 'https://images.unsplash.com/photo-1581091012184-5c76e12fbe1f?w=600&auto=format&fit=crop&q=80',
                blurb: 'Production tracking, quality logs, and data collection from the floor.'
              },
              {
                name: 'Public Sector',
                img: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&auto=format&fit=crop&q=80',
                blurb: 'Citizen services, forms, and transparent reporting with accessibility in mind.'
              }
            ].map((ind) => (
              <div
                key={ind.name}
                className="group p-6 text-center bg-white dark:bg-neutral-04/30 rounded-2xl shadow-md border border-neutral-03/10 transition-all duration-300 hover:shadow-glow scroll-reveal"
              >
                <div className="mx-auto h-[300px] w-[300px] rounded-xl overflow-hidden border border-neutral-03/10">
                  <img
                    src={ind.img}
                    alt={`${ind.name} illustration`}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      target.src = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80';
                    }}
                  />
                </div>
                <h3 className="mt-6 text-lg font-semibold gradient-text">{ind.name}</h3>
                <p className="mt-2 text-sm text-gray-700 dark:text-neutral-03">{ind.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="section-y">
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">How to start a partnership</h2>
            <p className="text-lg sm:text-xl text-gray-700 dark:text-neutral-03">
              Simple and transparent process from first contact to delivery
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { step: '01', title: 'Reach out', slug: 'reach-out', description: 'Start the journey by contacting us' },
              { step: '02', title: 'Discovery', slug: 'discovery', description: "Let's explore your project requirements" },
              { step: '03', title: 'Technical Review', slug: 'technical-review', description: 'Dive deeper with specialized discussion' },
              { step: '04', title: 'Team Assembly', slug: 'team-assembly', description: "We'll craft a team recommendation" },
              { step: '05', title: 'Launch', slug: 'launch', description: 'Meet your team and begin creating' }
            ].map((item) => (
              <Link
                key={item.step}
                to={`/process#${item.slug}`}
                className="card text-center group hover:scale-105 transition-all duration-300 scroll-reveal focus:outline-none focus:ring-2 focus:ring-gradient-start"
              >
                <div className="text-3xl font-bold gradient-text mb-3">{item.step}</div>
                <h3 className="text-lg font-semibold gradient-text mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700 dark:text-neutral-03">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section id="engagements" className="bg-gradient-to-b from-neutral-04/20 to-transparent section-y relative overflow-hidden">
        <div className="absolute inset-0" style={{opacity: 0.5}}>
          <img 
            src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&auto=format&fit=crop" 
            alt="Business Planning" 
            className="img-bg"
          />
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center scroll-reveal">
            <h2 className="text-base font-semibold leading-7 text-white bg-gradient-01 inline-block px-4 py-1 rounded-full drop-shadow-lg">Engagements</h2>
            <p className="mt-2 heading-lg text-white font-display drop-shadow-lg">
              Project-based contracts that fit your roadmap
            </p>
            <p className="mt-6 lead text-gray-800 dark:text-neutral-02 drop-shadow-md">
              Choose fixed-scope deliveries or flexible retainers for build + maintenance.
            </p>
          </div>
          
          <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
            {engagements.map((tier, idx) => (
              <div
                key={tier.name}
                className={`relative rounded-3xl p-8 shadow-sm border transition-all duration-500 hover:-translate-y-2 group fade-in-up ${
                  tier.popular
                    ? 'bg-gradient-01 border-gradient-start shadow-glow'
                    : 'bg-neutral-04 border-neutral-03/10 hover:shadow-glow'
                }`}
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-01 px-4 py-1 text-sm font-semibold text-neutral-01 shadow-glow animate-pulse">
                    Most Popular
                  </div>
                )}
                
                <h3 className={`text-2xl font-bold transition-all duration-300 ${tier.popular ? 'text-neutral-01 group-hover:scale-105' : 'gradient-text'}`}>
                  {tier.name}
                </h3>
                <p className={`mt-4 text-sm transition-colors duration-300 ${tier.popular ? 'text-neutral-01/80' : 'text-gray-700 dark:text-neutral-03 group-hover:text-gradient-start'}`}>
                  {tier.description}
                </p>
                
                <ul className="mt-8 space-y-3">
                  {tier.points.map((point, pointIdx) => (
                    <li key={point} className="flex gap-x-3 transition-all duration-300" style={{transitionDelay: `${pointIdx * 100}ms`}}>
                      <CheckCircle className={`h-6 w-5 flex-none transition-all duration-300 ${tier.popular ? 'text-neutral-01 group-hover:scale-110' : 'text-gradient-start group-hover:scale-110'}`} />
                      <span className={`text-sm leading-6 transition-colors duration-300 ${tier.popular ? 'text-neutral-01/80' : 'text-gray-700 dark:text-neutral-03 group-hover:text-gradient-start'}`}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/contact"
                  className={`mt-8 block w-full rounded-full py-3 px-4 text-center text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                    tier.popular
                      ? 'bg-neutral-04 text-neutral-02 hover:bg-neutral-01 shadow-glow'
                      : 'bg-gradient-01 text-neutral-01 hover:shadow-glow'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white/50 dark:bg-gradient-to-b dark:from-neutral-04/10 dark:to-transparent section-y">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center fade-in-up">
            <h2 className="text-base font-semibold leading-7 text-white bg-gradient-to-r from-[#551027] to-[#551027] dark:bg-gradient-01 inline-block px-4 py-1 rounded-full">FAQ</h2>
            <p className="mt-2 heading-lg gradient-text font-display">
              Frequently asked questions
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-3xl space-y-6">
            {faqs.map((faq, idx) => (
              <div key={faq.question} className="rounded-2xl card p-8 border border-gray-200 dark:border-neutral-03/10 transition-all duration-500 hover:shadow-glow hover:-translate-y-1 group fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gradient-start transition-colors duration-300">{faq.question}</h3>
                <p className="mt-3 text-gray-700 dark:text-neutral-03 transition-colors duration-300 group-hover:text-[#551027] dark:group-hover:text-gradient-start">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-neutral-04 section-y overflow-hidden">
        <div className="absolute inset-0 bg-gradient-03 opacity-20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-10"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
          <h2 className="heading-lg gradient-text font-display fade-in-up">Ready to start your project?</h2>
          <p className="mx-auto mt-6 max-w-2xl lead text-gray-800 dark:text-neutral-03 fade-in-up" style={{animationDelay: '0.1s'}}>
            We scope, build, launch, and maintain. Book a discovery call to align on goals and milestones.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row fade-in-up" style={{animationDelay: '0.2s'}}>
            <Link
              to="/contact"
              className="rounded-full bg-gradient-01 px-8 py-4 text-lg font-semibold text-neutral-01 shadow-glow-lg transition-all duration-300 hover:shadow-glow hover:scale-105"
            >
              Book Discovery Call
            </Link>
            <a 
              href="https://areiva.ie/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="rounded-full border-2 border-neutral-03/30 bg-neutral-04/50 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-neutral-03 transition-all duration-300 hover:border-neutral-03/50 hover:bg-neutral-04/70 hover:scale-105"
            >
              View Sample Contracts
            </a>
          </div>
        </div>
      </section>

      {/* Sticky Bottom Ribbon CTA */}
      <div className="sticky-ribbon">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="font-semibold gradient-text transition-colors duration-300">Let's scope your next milestone</div>
            <div className="text-sm text-gray-700 dark:text-neutral-03 transition-colors duration-300 hover:text-gradient-start">Fixed-scope or flexible contracts • Maintenance included</div>
          </div>
          <Link to="/contact" className="rounded-full bg-gradient-01 px-4 py-2 text-sm font-semibold text-neutral-01 transition-all duration-300 hover:scale-105 shadow-glow">
            Book Call
          </Link>
        </div>
      </div>
    </div>
  );
}

// Helper component for sparkles icon
function Sparkles({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

// Animated counter for stats
function AnimatedCounter({ value }: { value: string }) {
  return (
    <div className="text-4xl font-extrabold gradient-text transition-all duration-500 hover:scale-110">
      {value}
    </div>
  );
}
