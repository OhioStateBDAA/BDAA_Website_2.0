'use client'
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { PageHero } from '@/components/layout/PageHero';
import styles from './partners.module.css';
import { Button } from '@/components/ui/Button';
import React, { useState } from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import emailjs from '@emailjs/browser';





interface EventImage {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}



const eventImages: EventImage[] = [
  {
    id: 1,
    title: "Data I/O",
    description: "Our annual one-day hackathon. The 2026 event had more than 270 registrations and 45 projects.",
    imageUrl: "/img/2026/data-io-kickoff.jpg"
  },
  {
    id: 2,
    title: "Research Gala",
    description: "Members present their semester projects to industry professionals.",
    imageUrl: "/img/2026/gala-floor.jpg"
  },
  {
    id: 3,
    title: "Tech talks",
    description: "Companies speak at our weekly meetings. Huntington, Fifth Third and Union Home Mortgage joined us in fall 2026.",
    imageUrl: "/img/events/BOA.JPG"
  },

];

const emailConfigured = Boolean(process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID && process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID && process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);

export default function PartnersPage() {
  const reduceMotion = useReducedMotion();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || !emailConfigured) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      // Convert FormData to regular object for EmailJS
      const templateParams = {
        company_name: formData.get('companyName'),
        contact_name: formData.get('contactName'),
        email: formData.get('email'),
        phone: formData.get('phone') || 'Not provided',
        website: formData.get('website') || 'Not provided',
        partnership_type: formData.get('partnershipType'),
        message: formData.get('message'),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
      };

      // Send email using EmailJS
      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!, // Your EmailJS service ID
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!, // Your EmailJS template ID
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! // Your EmailJS public key
      );

      if (result.status === 200) {
        setSubmitStatus('success');
        setSubmitMessage('Thank you! Your partnership application has been submitted successfully. We will get back to you soon.');
        form.reset();
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      setSubmitMessage('Sorry, there was an error submitting your application. Your entries are saved in the form. Please try again or email ohiostatebdaa@gmail.com.');
    } finally {
      setIsSubmitting(false);

    }
  };

  return (
    <main id="main-content" tabIndex={-1} className="page-partners  w-full max-w-full overflow-x-clip min-h-screen w-full bg-bd-background">
      <PageHero title="Partner with BDAA" text="Give a tech talk, provide a dataset, sponsor Data I/O or meet our members.">
        <a href="#sponsorship-application">Get in touch</a>
      </PageHero>

      <Container>
        <div className={styles.events}>
          {eventImages.map(event => (
            <figure key={event.id}>
              <div><Image src={event.imageUrl} alt={event.title} fill sizes="(max-width: 899px) 92vw, 400px" /></div>
              <figcaption><h2>{event.title}</h2><p>{event.description}</p></figcaption>
            </figure>
          ))}
        </div>
      </Container>

      {/* Sponsorship Application Form */}
      <Section padding="lg" background="default" id="sponsorship-application">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-black mb-6">
                Contact us
              </h2>
              <p className="text-lg text-black leading-relaxed">
                {emailConfigured ? 'Fill out the form and we’ll get back to you.' : 'Tell us about your company and how you would like to work with BDAA.'}
              </p>
            </div>

            {/* Status Messages */}
            <AnimatePresence>
              {submitStatus !== 'idle' && (
                <motion.div
                  role={submitStatus === 'error' ? 'alert' : 'status'}
                  initial={reduceMotion ? false : { opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`mb-6 p-4 rounded-lg border flex items-center gap-3 ${submitStatus === 'success'
                      ? 'bg-green-50 border-green-200 text-green-800'
                      : 'bg-red-50 border-red-200 text-red-800'
                    }`}
                >
                  {submitStatus === 'success' ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  )}
                  <p className="font-medium">{submitMessage}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {!emailConfigured && (
              <p className="text-center">
                <a className="inline-flex min-h-[54px] items-center rounded-xl bg-[var(--highlight)] px-7 text-[17px] font-semibold text-white" href="mailto:ohiostatebdaa@gmail.com?subject=Partnering%20with%20BDAA">Email ohiostatebdaa@gmail.com</a>
              </p>
            )}
            {emailConfigured && <form onSubmit={handleSubmit} className="surface-card bg-[var(--background-white)] text-black p-8 rounded-xl border border-[var(--border-black)]">
              <div className="text-black grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="companyName" className="block text-sm font-primary font-bold text-black mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    required
                    disabled={isSubmitting}
                    className="w-full  px-4 py-3 border border-[var(--border-black)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--highlight)] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
                

                <div>
                  <label htmlFor="contactName" className="block text-sm font-primary font-bold text-black mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="contactName"
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-[var(--border-black)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--highlight)] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-primary font-bold text-black mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-[var(--border-black)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--highlight)] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-primary font-bold text-black mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-[var(--border-black)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--highlight)] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="website" className="block text-sm font-primary font-bold text-black mb-2">
                    Company Website
                  </label>
                  <input
                    type="url"
                    id="website"
                    name="website"
                    placeholder="https://"
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-[var(--border-black)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--highlight)] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="partnershipType" className="block text-sm font-primary font-bold text-black mb-2">
                    Partnership Type *
                  </label>
                  <select
                    id="partnershipType"
                    name="partnershipType"
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-[var(--border-black)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--highlight)] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">Select Partnership Type</option>
                    <option value="event-sponsor">Event Sponsorship</option>
                    <option value="workshop-partner">Workshop Partner</option>
                    <option value="career-development">Career Development</option>
                    <option value="technology-partner">Technology Partner</option>
                    <option value="research-collaboration">Research Collaboration</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="message" className="block text-sm font-primary font-bold text-black mb-2">
                    Partnership Details & Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    disabled={isSubmitting}
                    placeholder="Tell us about your organization, partnership goals, and how you&apos;d like to collaborate with BDAA..."
                    className="w-full px-4 py-3 border border-[var(--border-black)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--highlight)] focus:border-transparent resize-vertical disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button
                  label={isSubmitting ? "Submitting..." : "Submit Partnership Application"}
                  color="var(--highlight)"
                  showArrow={!isSubmitting}
                  type="submit"
                  disabled={isSubmitting}
                  className={isSubmitting ? "opacity-50 cursor-not-allowed" : ""}
                />
                <p className="text-sm text-gray-600 mt-4">
                  We&apos;ll review your application and get back to you ASAP.
                </p>
              </div>
            </form>}
          </div>
        </Container>
      </Section>
    </main>
  );
}