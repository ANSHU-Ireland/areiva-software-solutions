import { Briefcase, MapPin, Clock, ArrowRight, Code, Rocket, Users, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Careers() {
  useScrollReveal();

  const openPositions = [
    {
      title: 'Senior Full-Stack Developer',
      department: 'Engineering',
      location: 'Remote / Dublin',
      type: 'Full-time',
      description: 'Build scalable web applications using React, Node.js, and modern cloud infrastructure.',
      requirements: ['5+ years experience', 'React & Node.js expertise', 'Cloud platforms (AWS/Azure)', 'Team leadership skills']
    },
    {
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Remote / Dublin',
      type: 'Full-time',
      description: 'Create beautiful, intuitive user interfaces and exceptional user experiences for our clients.',
      requirements: ['3+ years experience', 'Figma/Sketch proficiency', 'Strong portfolio', 'User research skills']
    },
    {
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote / Dublin',
      type: 'Full-time',
      description: 'Manage CI/CD pipelines, infrastructure automation, and cloud deployments.',
      requirements: ['4+ years experience', 'Docker & Kubernetes', 'AWS/Azure/GCP', 'Infrastructure as Code']
    },
    {
      title: 'Product Manager',
      department: 'Product',
      location: 'Remote / Dublin',
      type: 'Full-time',
      description: 'Drive product strategy, roadmap planning, and collaborate with clients to deliver exceptional solutions.',
      requirements: ['3+ years experience', 'Agile methodologies', 'Technical background', 'Client management']
    }
  ];

  const benefits = [
    {
      icon: Rocket,
      title: 'Growth & Learning',
      description: 'Annual learning budget, conference attendance, and mentorship programs'
    },
    {
      icon: Users,
      title: 'Flexible Work',
      description: 'Remote-first culture with flexible hours and work-life balance'
    },
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance and wellness programs'
    },
    {
      icon: Code,
      title: 'Latest Technology',
      description: 'Work with cutting-edge tools and technologies on exciting projects'
    }
  ];

  const values = [
    {
      title: 'Innovation First',
      description: 'We embrace new technologies and approaches to solve complex problems.',
      icon: '💡'
    },
    {
      title: 'Quality Matters',
      description: 'We take pride in delivering exceptional work that exceeds expectations.',
      icon: '⭐'
    },
    {
      title: 'Collaboration',
      description: 'We believe the best solutions come from working together.',
      icon: '🤝'
    },
    {
      title: 'Continuous Learning',
      description: 'We invest in our team\'s growth and encourage experimentation.',
      icon: '📚'
    }
  ];

  return (
    <div className="animated-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-03 opacity-30 blur-3xl animate-pulse" />
          <div className="absolute top-60 -left-40 h-96 w-96 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        </div>
        <div className="mx-auto max-w-4xl container-px text-center scroll-reveal">
          <h1 className="heading-xl gradient-text font-display mb-6">
            Join Our Team
          </h1>
          <p className="lead text-gray-800 dark:text-neutral-02">
            Build the future of software with a team that values innovation, quality, and collaboration.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-40 right-40 h-80 w-80 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        </div>
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">
              Why Work With Us
            </h2>
            <p className="lead text-gray-800 dark:text-neutral-03 max-w-2xl mx-auto">
              We're building something special, and we want talented people to be part of it.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div 
                key={value.title} 
                className="card card-hover text-center scroll-reveal"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold gradient-text mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-700 dark:text-neutral-03">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-40 left-40 h-96 w-96 rounded-full bg-gradient-03 opacity-25 blur-3xl animate-pulse" style={{animationDelay: '3s'}} />
        </div>
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">
              Benefits & Perks
            </h2>
            <p className="lead text-gray-800 dark:text-neutral-03 max-w-2xl mx-auto">
              We invest in our team's success and well-being.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <div 
                key={benefit.title} 
                className="card card-hover scroll-reveal"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-01 backdrop-blur-sm flex items-center justify-center mb-4">
                  <benefit.icon className="h-6 w-6 text-neutral-01" />
                </div>
                <h3 className="text-xl font-bold gradient-text mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-700 dark:text-neutral-03">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 -right-40 h-80 w-80 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '4s'}} />
        </div>
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">
              Open Positions
            </h2>
            <p className="lead text-gray-800 dark:text-neutral-03 max-w-2xl mx-auto">
              Find your next opportunity and help us build amazing products.
            </p>
          </div>

          <div className="space-y-6">
            {openPositions.map((position, idx) => (
              <div 
                key={position.title} 
                className="card card-hover scroll-reveal"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <h3 className="text-2xl font-bold gradient-text">
                        {position.title}
                      </h3>
                      <span className="px-3 py-1 text-xs font-semibold bg-gradient-01 text-neutral-01 rounded-full">
                        {position.department}
                      </span>
                    </div>
                    
                    <p className="text-gray-700 dark:text-neutral-03 mb-4">{position.description}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-700 dark:text-neutral-03 mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-accent-01" />
                        <span>{position.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-accent-01" />
                        <span>{position.type}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {position.requirements.map((req, reqIdx) => (
                        <span 
                          key={reqIdx}
                          className="px-3 py-1 text-xs bg-neutral-04 border border-neutral-03/20 rounded-lg text-gray-800 dark:text-neutral-02"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="group flex items-center justify-center gap-2 rounded-full bg-gradient-01 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:scale-105 whitespace-nowrap"
                  >
                    Apply Now
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-gradient-03 opacity-25 blur-3xl animate-pulse" style={{animationDelay: '5s'}} />
        </div>
        <div className="mx-auto max-w-4xl container-px text-center scroll-reveal">
          <h2 className="heading-lg gradient-text font-display mb-6">
            Don't See a Perfect Fit?
          </h2>
          <p className="lead text-gray-800 dark:text-neutral-03 mb-8">
            We're always looking for talented people. Send us your resume and let's talk about how you can contribute to our team.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-01 px-8 py-4 text-lg font-semibold text-white shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:scale-105"
          >
            Get in Touch
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
