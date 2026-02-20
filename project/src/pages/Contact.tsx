import { useState, FormEvent } from 'react';
import { Mail, MapPin, CheckCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact() {
  useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget_range: '',
    timeline: '',
    project_description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage(null);

    if (!supabase) {
      setSubmitStatus('error');
      setErrorMessage('Contact form is currently unavailable. Please email us directly.');
      setIsSubmitting(false);
      return;
    }

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([formData]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        budget_range: '',
        timeline: '',
        project_description: '',
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      setErrorMessage('Something went wrong. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="animated-bg">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-03 opacity-30 blur-3xl animate-pulse" />
          <div className="absolute top-60 -left-40 h-96 w-96 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        </div>
        <div className="mx-auto max-w-4xl container-px text-center scroll-reveal">
          <h1 className="heading-xl gradient-text font-display mb-6">
            Let's Talk
          </h1>
          <p className="lead text-gray-800 dark:text-neutral-02">
            Ready to start your project? Fill out the form below or book a
            30-minute discovery call to discuss your goals.
          </p>
        </div>
      </section>

      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-40 right-40 h-80 w-80 rounded-full bg-gradient-03 opacity-20 blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        </div>
        <div className="mx-auto max-w-5xl container-px">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 scroll-reveal">
              <h2 className="text-2xl font-bold gradient-text mb-6">
                Get in touch
              </h2>
              <p className="text-gray-700 dark:text-neutral-03 mb-8">
                We typically respond within 24 hours. For urgent inquiries,
                feel free to call us directly.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-6 w-6 text-accent-01 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white">Email</p>
                    <a
                      href="mailto:hello@agency.com"
                      className="text-accent-01 hover:text-gradient-start transition-colors"
                    >
                      hello@agency.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-accent-01 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white">Location</p>
                    <p className="text-gray-700 dark:text-neutral-03">Dublin, Ireland</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 card bg-gradient-01">
                <h3 className="font-bold text-white mb-2">
                  Prefer to talk first?
                </h3>
                <p className="text-sm text-neutral-01 mb-4">
                  Book a 30-minute discovery call to discuss your project.
                </p>
                <a
                  href="#book-call"
                  className="inline-flex items-center justify-center w-full rounded-lg bg-neutral-04 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-05 transition-colors"
                >
                  Book a call
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 scroll-reveal">
              {submitStatus === 'success' ? (
                <div className="card bg-gradient-01 text-center">
                  <CheckCircle className="h-16 w-16 text-white mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Thank you!
                  </h3>
                  <p className="text-neutral-01">
                    We've received your message and will get back to you within
                    24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {!isSupabaseConfigured && (
                    <div className="card bg-neutral-04 border border-neutral-03/20">
                      <p className="text-neutral-02 text-sm">
                        The contact form is temporarily unavailable. Please email us directly.
                      </p>
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-neutral-02 mb-2"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-neutral-04 border border-neutral-03/20 rounded-lg text-white focus:ring-2 focus:ring-gradient-start focus:border-transparent outline-none placeholder:text-neutral-03"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-neutral-02 mb-2"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-neutral-04 border border-neutral-03/20 rounded-lg text-white focus:ring-2 focus:ring-gradient-start focus:border-transparent outline-none placeholder:text-neutral-03"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-neutral-02 mb-2"
                    >
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-04 border border-neutral-03/20 rounded-lg text-white focus:ring-2 focus:ring-gradient-start focus:border-transparent outline-none placeholder:text-neutral-03"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="budget_range"
                        className="block text-sm font-medium text-neutral-02 mb-2"
                      >
                        Budget Range
                      </label>
                      <select
                        id="budget_range"
                        name="budget_range"
                        value={formData.budget_range}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-neutral-04 border border-neutral-03/20 rounded-lg text-white focus:ring-2 focus:ring-gradient-start focus:border-transparent outline-none"
                      >
                        <option value="" className="bg-neutral-04">Select a range</option>
                        <option value="10k-25k" className="bg-neutral-04">€10k - €25k</option>
                        <option value="25k-50k" className="bg-neutral-04">€25k - €50k</option>
                        <option value="50k-100k" className="bg-neutral-04">€50k - €100k</option>
                        <option value="100k+" className="bg-neutral-04">€100k+</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="timeline"
                        className="block text-sm font-medium text-neutral-02 mb-2"
                      >
                        Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-neutral-04 border border-neutral-03/20 rounded-lg text-white focus:ring-2 focus:ring-gradient-start focus:border-transparent outline-none"
                      >
                        <option value="" className="bg-neutral-04">Select a timeline</option>
                        <option value="asap" className="bg-neutral-04">ASAP</option>
                        <option value="1-3-months" className="bg-neutral-04">1-3 months</option>
                        <option value="3-6-months" className="bg-neutral-04">3-6 months</option>
                        <option value="6-months+" className="bg-neutral-04">6+ months</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="project_description"
                      className="block text-sm font-medium text-neutral-02 mb-2"
                    >
                      Project Description
                    </label>
                    <textarea
                      id="project_description"
                      name="project_description"
                      rows={6}
                      value={formData.project_description}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-04 border border-neutral-03/20 rounded-lg text-white focus:ring-2 focus:ring-gradient-start focus:border-transparent outline-none resize-none placeholder:text-neutral-03"
                      placeholder="Tell us about your project, goals, and any specific requirements..."
                    />
                  </div>

                  {submitStatus === 'error' && (
                    <div className="card bg-red-900/20 border border-red-500/20">
                      <p className="text-red-400 text-sm">
                        {errorMessage ?? 'Something went wrong. Please try again or email us directly.'}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || !isSupabaseConfigured}
                    className="w-full rounded-lg bg-gradient-01 px-6 py-4 text-base font-semibold text-white shadow-glow hover:shadow-glow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Submitting...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
