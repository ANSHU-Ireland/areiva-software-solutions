import { Link } from 'react-router-dom';
import { Smartphone, Globe, Brain, ArrowRight, Code, RefreshCw, Plug, Palette, Cloud, CheckCircle } from 'lucide-react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import CTASection from '../components/CTASection';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Services() {
  useScrollReveal();
  
  const services = [
    {
      icon: Code,
      title: 'Custom Software Development',
      description: 'Tailor-made software solutions designed to meet your unique business needs and drive digital transformation.',
      features: [
        'Full-stack development',
        'Scalable architecture',
        'Agile methodology',
        'Continuous delivery'
      ],
      image: '💻'
    },
    {
      icon: RefreshCw,
      title: 'Legacy System Modernization',
      description: 'Upgrade your outdated systems for improved performance, security, and efficiency without disrupting operations.',
      features: [
        'System assessment',
        'Migration strategy',
        'Zero downtime deployment',
        'Performance optimization'
      ],
      image: '🔄'
    },
    {
      icon: Plug,
      title: 'API Integrations',
      description: 'Seamlessly connect your applications with powerful API integrations and microservices architecture.',
      features: [
        'RESTful APIs',
        'Third-party integrations',
        'API security',
        'Real-time data sync'
      ],
      image: '🔌'
    },
    {
      icon: Brain,
      title: 'AI/ML Development & Consulting',
      description: 'Leverage artificial intelligence and machine learning to automate processes and gain valuable insights.',
      features: [
        'Predictive analytics',
        'Natural language processing',
        'Computer vision',
        'AI strategy consulting'
      ],
      image: '🤖'
    },
    {
      icon: Palette,
      title: 'UX/UI Design',
      description: 'Exceptional user experiences and interfaces that delight your customers and drive engagement.',
      features: [
        'User research',
        'Wireframing & prototyping',
        'Visual design',
        'Usability testing'
      ],
      image: '🎨'
    },
    {
      icon: Cloud,
      title: 'Cloud Development',
      description: 'Scalable and secure cloud solutions to support your business growth and global expansion.',
      features: [
        'AWS, Azure, GCP',
        'Cloud migration',
        'DevOps & CI/CD',
        'Infrastructure as code'
      ],
      image: '☁️'
    }
  ];

  const industries = [
    { name: 'FinTech', icon: 'bi-currency-dollar' },
    { name: 'Healthcare', icon: 'bi-heart-pulse' },
    { name: 'E-commerce', icon: 'bi-cart' },
    { name: 'Education', icon: 'bi-mortarboard' },
    { name: 'Real Estate', icon: 'bi-building' },
    { name: 'Logistics', icon: 'bi-truck' }
  ];

  return (
    <div className="animated-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-20 sm:pb-28 lg:pb-32">
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&auto=format&fit=crop" 
            alt="Software Development" 
            className="img-bg opacity-10"
          />
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-03 opacity-30 blur-3xl animate-pulse" />
          <div className="absolute top-60 -left-40 h-96 w-96 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        </div>
        
        <div className="mx-auto max-w-7xl container-px">
          <div className="mx-auto max-w-3xl text-center scroll-reveal">
            <h1 className="mb-6 heading-xl gradient-text font-display">
              Comprehensive Software Development Services
            </h1>
            <p className="mb-10 lead text-neutral-03">
              Quick-to-onboard teams working in perfect sync that can build, modernize and scale your software. At any stage of your product.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-01 px-8 py-4 text-lg font-semibold text-neutral-01 shadow-glow hover:shadow-glow-lg transition-all duration-300"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-y bg-neutral-04/30 relative overflow-hidden">
        <div className="absolute inset-0 opacity-8">
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop" 
            alt="Software Development Team" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mx-auto max-w-7xl container-px relative z-10">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">What We Do</h2>
            <p className="lead text-neutral-03">
              End-to-end software development services for your business success
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <div 
                key={service.title} 
                className="card card-hover scroll-reveal group"
              >
                <div className="text-6xl mb-6">{service.image}</div>
                <service.icon className="h-8 w-8 text-gradient-start mb-4" />
                <h3 className="text-xl font-bold gradient-text mb-3">{service.title}</h3>
                <p className="text-neutral-03 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-neutral-03">
                      <CheckCircle className="h-4 w-4 text-gradient-start flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="section-y">
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">Industry Expertise</h2>
            <p className="lead text-neutral-03">
              Specialized knowledge across multiple industries
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, idx) => (
              <div 
                key={industry.name}
                className="card text-center group hover:scale-105 transition-all duration-300 scroll-reveal-scale"
              >
                <i className={`${industry.icon} text-4xl text-gradient-start mb-3`}></i>
                <h3 className="font-semibold gradient-text">{industry.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Transform Your Business?"
        description="Let's discuss how our expertise can help you achieve your goals"
        primaryButtonText="Schedule a Consultation"
        primaryButtonHref="/contact"
      />
    </div>
  );
}
