import { useState } from 'react';
import { CheckCircle, X } from 'lucide-react';
import CTASection from '../components/CTASection';

interface CaseStudy {
  id: string;
  name: string;
  sector: string;
  description: string;
  tags: string[];
  overview: string;
  challenge: string;
  solution: string;
  tech: string[];
  results: string[];
}

export default function Work() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const caseStudies: CaseStudy[] = [
    {
      id: 'fintrack',
      name: 'FinTrack Pro',
      sector: 'Fintech',
      description: 'A comprehensive personal finance app helping users track spending and investments.',
      tags: ['Mobile', 'iOS', 'Android'],
      overview: 'FinTrack Pro needed a mobile app that would make personal finance management simple and engaging for everyday users. The challenge was creating an intuitive interface for complex financial data.',
      challenge: 'Users found existing finance apps overwhelming and abandoned them within weeks. Our client needed an app that would drive daily engagement while handling sensitive financial data securely.',
      solution: 'We built native iOS and Android apps with clean, card-based interfaces, smart categorization, and real-time spending insights. The app features biometric authentication, bank-level encryption, and beautiful data visualizations that make finance tracking feel effortless.',
      tech: ['Swift', 'Kotlin', 'Firebase', 'Plaid API', 'Chart.js'],
      results: [
        'Increased user engagement by 150%',
        '4.8-star rating on both app stores',
        '85% of users check the app daily',
        'Featured by Apple in "Apps We Love"',
      ],
    },
    {
      id: 'mediconnect',
      name: 'MediConnect',
      sector: 'Healthcare',
      description: 'A telehealth platform connecting patients with healthcare providers.',
      tags: ['Web', 'AI'],
      overview: 'MediConnect aimed to revolutionize how patients book appointments and communicate with doctors. They needed a HIPAA-compliant platform that worked seamlessly across devices.',
      challenge: 'Traditional appointment booking was taking too long, leading to patient frustration and missed appointments. The system needed to handle video consultations, secure messaging, and integrate with existing practice management software.',
      solution: 'We developed a responsive web platform with AI-powered appointment scheduling, secure video calls, and an intelligent chatbot for common queries. The system integrates with major EHR platforms and includes automated reminders and follow-ups.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'WebRTC', 'OpenAI API', 'AWS'],
      results: [
        'Reduced appointment booking time by 70%',
        'Decreased no-shows by 45%',
        'Handled 10,000+ video consultations in first 6 months',
        'Patient satisfaction score of 9.2/10',
      ],
    },
    {
      id: 'retailhub',
      name: 'RetailHub',
      sector: 'E-commerce',
      description: 'An omnichannel retail platform for fashion brands.',
      tags: ['Mobile', 'Web'],
      overview: 'RetailHub wanted to create a unified shopping experience across mobile and web, with features that would drive conversion and customer loyalty.',
      challenge: 'The brand was losing sales due to a fragmented shopping experience. Customers started on mobile but couldn\'t easily continue on desktop, and vice versa. Cart abandonment was high.',
      solution: 'We built a full-stack e-commerce platform with native mobile apps and a responsive web store. Features include personalized recommendations, one-click checkout, AR try-on for clothes, and seamless cart sync across devices.',
      tech: ['React Native', 'Next.js', 'Stripe', 'Shopify API', 'TensorFlow', 'Redis'],
      results: [
        'Boosted sales conversion by 45%',
        'Reduced cart abandonment by 35%',
        'Average order value increased by 28%',
        'Mobile sales grew from 40% to 65% of total revenue',
      ],
    },
    {
      id: 'logiflow',
      name: 'LogiFlow',
      sector: 'Logistics',
      description: 'An AI-powered logistics optimization platform.',
      tags: ['Web', 'AI'],
      overview: 'LogiFlow manages complex delivery networks for multiple e-commerce clients. They needed an intelligent system to optimize routes, predict delays, and automate dispatching.',
      challenge: 'Manual route planning was time-consuming and inefficient, leading to wasted fuel, late deliveries, and unhappy customers. The company needed real-time visibility and predictive capabilities.',
      solution: 'We created a web-based logistics platform with machine learning models for route optimization, demand forecasting, and dynamic scheduling. The system provides real-time tracking, automated dispatch, and integrates with major carrier APIs.',
      tech: ['Vue.js', 'Python', 'Django', 'PostgreSQL', 'Google Maps API', 'scikit-learn'],
      results: [
        'Optimized delivery routes, saved 30% in costs',
        'Reduced late deliveries by 60%',
        'Improved fleet utilization by 40%',
        'Processing 50,000+ deliveries per month',
      ],
    },
    {
      id: 'edumate',
      name: 'EduMate',
      sector: 'EdTech',
      description: 'A collaborative learning platform for schools and universities.',
      tags: ['Web', 'Mobile', 'AI'],
      overview: 'EduMate wanted to create an engaging platform where students could collaborate on projects, get AI-powered tutoring, and teachers could track progress effectively.',
      challenge: 'Existing learning management systems were clunky and didn\'t encourage collaboration. Students found them boring, and teachers struggled with tracking individual progress in large classes.',
      solution: 'We built a modern learning platform with real-time collaboration tools, interactive whiteboards, AI tutoring assistants, and comprehensive analytics. The mobile app ensures students can learn anywhere, anytime.',
      tech: ['React', 'React Native', 'Node.js', 'MongoDB', 'Socket.io', 'Claude API'],
      results: [
        'Adopted by 50+ schools in first year',
        'Student engagement increased by 80%',
        'Teacher efficiency improved by 50%',
        'Platform used by 25,000+ students',
      ],
    },
    {
      id: 'proptech',
      name: 'HomeFinder AI',
      sector: 'PropTech',
      description: 'An intelligent property search and recommendation platform.',
      tags: ['Web', 'AI', 'Mobile'],
      overview: 'HomeFinder AI set out to transform property search using machine learning to understand buyer preferences and recommend perfect matches.',
      challenge: 'Traditional property search was overwhelming, with hundreds of irrelevant listings. Buyers spent months searching and often missed properties that would have been perfect for them.',
      solution: 'We developed a smart platform that learns from user behavior, preferences, and interactions to recommend properties. Features include virtual tours, neighborhood insights, mortgage calculators, and instant agent messaging.',
      tech: ['Next.js', 'Flutter', 'Python', 'FastAPI', 'TensorFlow', 'Mapbox'],
      results: [
        'Average search-to-purchase time reduced by 40%',
        'User satisfaction rating of 4.9/5',
        '200,000+ properties listed',
        'Recommendation accuracy of 87%',
      ],
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-b from-gray-50 to-white py-20 sm:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Our Work
          </h1>
          <p className="text-xl text-gray-800">
            Real projects. Real results. We're proud to partner with companies
            across fintech, healthcare, retail, logistics, and beyond.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <button
                key={study.id}
                onClick={() => setSelectedCase(study)}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow text-left group"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#551027] text-white text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#551027] transition-colors">
                  {study.name}
                </h3>
                <p className="text-sm text-gray-700 mb-3">{study.sector}</p>
                <p className="text-gray-700">{study.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedCase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">{selectedCase.name}</h2>
              <button
                onClick={() => setSelectedCase(null)}
                  className="text-gray-700 hover:text-gray-900"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedCase.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-[#551027] text-white text-sm font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Overview</h3>
                  <p className="text-gray-700">{selectedCase.overview}</p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">The Challenge</h3>
                  <p className="text-gray-700">{selectedCase.challenge}</p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">What We Built</h3>
                  <p className="text-gray-700">{selectedCase.solution}</p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Results</h3>
                  <ul className="space-y-2">
                    {selectedCase.results.map((result) => (
                      <li key={result} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-800">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center w-full sm:w-auto rounded-lg bg-[#551027] px-6 py-3 text-base font-semibold text-white hover:bg-[#551027] transition-colors"
                  >
                    Start a project like this
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <CTASection
        title="Ready to create your success story?"
        description="Let's talk about your project and explore how we can help you achieve similar results."
        primaryButtonText="Get in touch"
        primaryButtonHref="/contact"
      />
    </div>
  );
}
