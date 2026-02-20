import { Users, Target, MessageSquare, Award, Shield } from 'lucide-react';
import CTASection from '../components/CTASection';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  useScrollReveal();
  const team = [
    {
      name: 'Fais',
      role: 'Founder',
      bio: 'Visionary leader driving innovation and building software solutions that make a difference.',
    },
    {
      name: 'Rudra Rawat',
      role: 'Lead Developer',
      bio: 'Full-stack expert specializing in scalable architectures and modern web technologies.',
    },
    {
      name: 'Anshu Kumar',
      role: 'Product Manager',
      bio: 'Ensuring smooth project execution with clear communication and strategic planning.',
    },
  ];

  const principles = [
    {
      icon: MessageSquare,
      title: 'Clear Communication',
      description: 'No jargon, no surprises. We keep you informed every step of the way with regular updates and honest conversations.',
    },
    {
      icon: Target,
      title: 'Honest Estimates',
      description: 'We give realistic timelines and budgets. If scope changes, we tell you immediately and explain the impact.',
    },
    {
      icon: Users,
      title: 'Small Senior Teams',
      description: 'You work directly with experienced developers, not junior staff. Smaller teams mean faster decisions and better code.',
    },
    {
      icon: Shield,
      title: 'You Own Everything',
      description: 'All code, designs, and intellectual property belong to you. No vendor lock-in, no hidden dependencies.',
    },
    {
      icon: Award,
      title: 'Quality Over Speed',
      description: 'We don\'t cut corners. Clean code, thorough testing, and proper documentation are standard on every project.',
    },
  ];

  return (
    <div className="animated-bg">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-03 opacity-30 blur-3xl animate-pulse" />
          <div className="absolute top-60 -left-40 h-96 w-96 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        </div>
        <div className="mx-auto max-w-4xl container-px text-center scroll-reveal">
          <h1 className="heading-xl gradient-text font-display mb-6">
            About Areiva
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 dark:text-neutral-02">
            We're a team of senior developers, designers, and product
            experts who love building software that matters.
          </p>
        </div>
      </section>

      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-40 right-40 h-80 w-80 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        </div>
        <div className="mx-auto max-w-4xl container-px">
          <div className="space-y-6 scroll-reveal">
            <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
              We started Areiva because we saw too many software projects
              fail for the wrong reasons. Not because of technology, but because
              of poor communication, unrealistic promises, and inexperienced teams.
            </p>
            <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
              We do things differently. Our team consists exclusively of senior
              developers and designers who've shipped products at scale. We're not
              a massive agency with dozens of junior staff. We're a tight-knit
              group that takes on fewer projects so we can give each one the
              attention it deserves.
            </p>
            <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
              Working with clients across Europe and beyond,
              we specialize in mobile apps, web applications, and AI solutions.
              Whether you're a startup validating an idea or an enterprise
              modernizing legacy systems, we bring the same level of expertise
              and commitment.
            </p>
            <p className="text-lg leading-relaxed text-gray-800 dark:text-neutral-02">
              Our goal is simple: build products that users love and that our
              clients are proud to put their name on. If that sounds like the
              kind of partner you're looking for, we'd love to talk.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-40 left-40 h-96 w-96 rounded-full bg-gradient-03 opacity-25 blur-3xl animate-pulse" style={{animationDelay: '3s'}} />
        </div>
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">
              Our Team
            </h2>
            <p className="lead text-gray-800 dark:text-neutral-03 max-w-2xl mx-auto">
              Senior professionals who've been there, done that, and love what they do.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={member.name}
                className="card card-hover text-center scroll-reveal"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="w-24 h-24 bg-gradient-01 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <i className="bi bi-person text-4xl text-neutral-01"></i>
                </div>
                <h3 className="text-xl font-bold gradient-text mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-accent-01 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-700 dark:text-neutral-03 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 -left-40 h-80 w-80 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '4s'}} />
        </div>
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="heading-lg gradient-text font-display mb-4">
              How We Work
            </h2>
            <p className="lead text-gray-800 dark:text-neutral-03 max-w-2xl mx-auto">
              The principles that guide every project we take on.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle, idx) => (
              <div 
                key={principle.title} 
                className="card card-hover scroll-reveal"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-01 backdrop-blur-sm flex items-center justify-center mb-4">
                  <principle.icon className="h-6 w-6 text-neutral-01" />
                </div>
                <h3 className="text-xl font-bold gradient-text mb-3">
                  {principle.title}
                </h3>
                <p className="text-gray-700 dark:text-neutral-03">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to work with us?"
        description="We're selective about the projects we take on, but if there's a good fit, we'd love to hear from you."
        primaryButtonText="Start a conversation"
        primaryButtonHref="/contact"
      />
    </div>
  );
}
