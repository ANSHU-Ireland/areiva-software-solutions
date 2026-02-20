import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Privacy() {
  useScrollReveal();

  return (
    <div className="animated-bg">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-03 opacity-30 blur-3xl animate-pulse" />
        </div>
        <div className="mx-auto max-w-4xl container-px scroll-reveal">
          <h1 className="heading-xl gradient-text font-display mb-6 text-center">
            Privacy Policy
          </h1>
          <p className="lead text-gray-800 dark:text-neutral-03 text-center mb-12">
            Last updated: December 13, 2025
          </p>

          <div className="space-y-8 text-neutral-02">
            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">1. Information We Collect</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                We collect information that you provide directly to us, including when you create an account, 
                contact us, or use our services. This may include your name, email address, company information, 
                and any other information you choose to provide.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">2. How We Use Your Information</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Monitor and analyze trends and usage</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">3. Information Sharing</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your 
                information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>With your consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and prevent fraud</li>
                <li>With service providers who assist our operations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">4. Data Security</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                We implement appropriate technical and organizational measures to protect your personal information 
                against unauthorized access, alteration, disclosure, or destruction. However, no method of 
                transmission over the internet is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">5. Your Rights</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Access your personal information</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Export your data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">6. Contact Us</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a href="mailto:privacy@areiva.com" className="text-accent-01 hover:text-gradient-start transition-colors">
                  privacy@areiva.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
