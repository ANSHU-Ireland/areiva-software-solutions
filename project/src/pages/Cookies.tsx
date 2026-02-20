import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Cookies() {
  useScrollReveal();

  return (
    <div className="animated-bg">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-40 left-40 h-96 w-96 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '3s'}} />
        </div>
        <div className="mx-auto max-w-4xl container-px scroll-reveal">
          <h1 className="heading-xl gradient-text font-display mb-6 text-center">
            Cookie Policy
          </h1>
          <p className="lead text-neutral-03 text-center mb-12">
            Last updated: December 13, 2025
          </p>

          <div className="space-y-8 text-neutral-02">
            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">What Are Cookies?</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                Cookies are small text files that are placed on your device when you visit our website. They help us 
                provide you with a better experience by remembering your preferences and understanding how you use our site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Types of Cookies We Use</h2>
              
              <div className="space-y-4">
                <div className="card">
                  <h3 className="text-lg font-bold gradient-text mb-2">Essential Cookies</h3>
                  <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                    These cookies are necessary for the website to function properly. They enable core functionality 
                    such as security, network management, and accessibility.
                  </p>
                </div>

                <div className="card">
                  <h3 className="text-lg font-bold gradient-text mb-2">Analytics Cookies</h3>
                  <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                    We use analytics cookies to understand how visitors interact with our website. This helps us 
                    improve our content and user experience. All data is anonymized.
                  </p>
                </div>

                <div className="card">
                  <h3 className="text-lg font-bold gradient-text mb-2">Preference Cookies</h3>
                  <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                    These cookies allow our website to remember choices you make (such as your language preference) 
                    to provide a more personalized experience.
                  </p>
                </div>

                <div className="card">
                  <h3 className="text-lg font-bold gradient-text mb-2">Marketing Cookies</h3>
                  <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                    With your consent, we may use marketing cookies to show you relevant advertisements based on 
                    your interests.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">How We Use Cookies</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">We use cookies to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Keep you signed in to your account</li>
                <li>Understand how you use our website</li>
                <li>Remember your preferences and settings</li>
                <li>Improve website performance and functionality</li>
                <li>Provide personalized content and recommendations</li>
                <li>Measure the effectiveness of our marketing campaigns</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Third-Party Cookies</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                We may use third-party services that also use cookies. These include:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Google Analytics for website analytics</li>
                <li>Social media platforms for sharing content</li>
                <li>Payment processors for secure transactions</li>
              </ul>
              <p className="leading-relaxed mt-4">
                These third parties have their own privacy policies governing their use of cookies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Managing Cookies</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                You can control and manage cookies in several ways:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Use our cookie consent tool to adjust your preferences</li>
                <li>Configure your browser settings to block or delete cookies</li>
                <li>Use browser plugins to manage cookies</li>
                <li>Opt out of interest-based advertising</li>
              </ul>
              <p className="leading-relaxed mt-4 text-neutral-03">
                Please note that blocking or deleting cookies may impact your experience on our website and 
                limit certain functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Updates to This Policy</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                We may update this Cookie Policy from time to time. Any changes will be posted on this page with 
                an updated revision date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Contact Us</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                If you have any questions about our use of cookies, please contact us at{' '}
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
