import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Terms() {
  useScrollReveal();

  return (
    <div className="animated-bg">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-40 -left-40 h-96 w-96 rounded-full bg-gradient-03 opacity-25 blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        </div>
        <div className="mx-auto max-w-4xl container-px scroll-reveal">
          <h1 className="heading-xl gradient-text font-display mb-6 text-center">
            Terms of Service
          </h1>
          <p className="lead text-gray-800 dark:text-neutral-03 text-center mb-12">
            Last updated: December 13, 2025
          </p>

          <div className="space-y-8 text-neutral-02">
            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">1. Acceptance of Terms</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                By accessing and using Areiva Software Solutions' services, you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">2. Services</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                Areiva provides custom software development services including but not limited to web applications, 
                mobile apps, and AI solutions. The specific scope of work will be defined in individual project agreements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">3. User Responsibilities</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">You agree to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Not use our services for any unlawful purpose</li>
                <li>Not interfere with the proper functioning of our services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">4. Intellectual Property</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                Upon full payment, all code, designs, and intellectual property created specifically for your project 
                will be transferred to you. We retain the right to use general techniques, concepts, and know-how 
                developed during the project for other clients.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">5. Payment Terms</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                Payment terms are specified in individual project agreements. Typical structure includes milestone-based 
                payments (30% upfront, 40% at mid-point, 30% on delivery) or monthly retainers for ongoing work.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">6. Limitation of Liability</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                Areiva shall not be liable for any indirect, incidental, special, or consequential damages arising 
                from the use of our services. Our total liability shall not exceed the amount paid for the specific 
                services in question.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">7. Termination</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                Either party may terminate the agreement with written notice as specified in the project agreement. 
                Upon termination, you will be responsible for payment for all work completed up to that point.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">8. Changes to Terms</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                We reserve the right to modify these terms at any time. We will notify users of any material changes 
                via email or through our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">9. Contact Us</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                If you have any questions about these Terms of Service, please contact us at{' '}
                <a href="mailto:legal@areiva.com" className="text-accent-01 hover:text-gradient-start transition-colors">
                  legal@areiva.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
