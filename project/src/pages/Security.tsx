import { useScrollReveal } from '../hooks/useScrollReveal';
import { Shield, Lock, Key, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Security() {
  useScrollReveal();

  const securityFeatures = [
    {
      icon: Lock,
      title: 'Data Encryption',
      description: 'All data is encrypted in transit using TLS 1.3 and at rest using AES-256 encryption.'
    },
    {
      icon: Key,
      title: 'Access Control',
      description: 'Role-based access control and multi-factor authentication to protect your accounts.'
    },
    {
      icon: Shield,
      title: 'SOC 2 Compliance',
      description: 'We follow industry-standard security practices and maintain SOC 2 compliance.'
    },
    {
      icon: AlertTriangle,
      title: 'Threat Monitoring',
      description: '24/7 security monitoring and automated threat detection systems.'
    },
  ];

  return (
    <div className="animated-bg">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 right-40 h-96 w-96 rounded-full bg-gradient-03 opacity-25 blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        </div>
        <div className="mx-auto max-w-4xl container-px scroll-reveal">
          <h1 className="heading-xl gradient-text font-display mb-6 text-center">
            Security
          </h1>
          <p className="lead text-gray-800 dark:text-neutral-03 text-center mb-12">
            Your security is our top priority
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {securityFeatures.map((feature, idx) => (
              <div key={feature.title} className="card scroll-reveal" style={{animationDelay: `${idx * 0.1}s`}}>
                <div className="h-12 w-12 rounded-xl bg-gradient-01 backdrop-blur-sm flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-neutral-01" />
                </div>
                <h3 className="text-xl font-bold gradient-text mb-3">{feature.title}</h3>
                <p className="text-gray-700 dark:text-neutral-03">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="space-y-8 text-neutral-02">
            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Infrastructure Security</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                Our infrastructure is hosted on enterprise-grade cloud platforms with multiple layers of security:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Regular security audits and penetration testing</li>
                <li>Automated backup systems with encryption</li>
                <li>DDoS protection and web application firewall</li>
                <li>Network isolation and segmentation</li>
                <li>Intrusion detection and prevention systems</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Code Security</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                We follow secure coding practices throughout the development lifecycle:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Code reviews for all changes</li>
                <li>Automated security scanning in CI/CD pipeline</li>
                <li>Dependency vulnerability monitoring</li>
                <li>OWASP Top 10 compliance</li>
                <li>Regular security training for developers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Data Protection</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                We implement comprehensive data protection measures:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>Data encryption at rest and in transit</li>
                <li>Regular automated backups</li>
                <li>Data residency options for compliance</li>
                <li>Secure data disposal procedures</li>
                <li>GDPR and privacy law compliance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Incident Response</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02 mb-4">
                In the unlikely event of a security incident:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
                <li>24/7 incident response team</li>
                <li>Documented incident response procedures</li>
                <li>Prompt notification to affected parties</li>
                <li>Post-incident analysis and improvements</li>
                <li>Transparent communication throughout the process</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold gradient-text mb-4">Report a Vulnerability</h2>
              <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
                If you discover a security vulnerability, please report it to{' '}
                <a href="mailto:security@areiva.com" className="text-accent-01 hover:text-gradient-start transition-colors">
                  security@areiva.com
                </a>
                . We take all reports seriously and will respond promptly.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
