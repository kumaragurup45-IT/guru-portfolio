import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import emailjs from '@emailjs/browser';

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_ne3h1sb',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_0rw23cq',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '_SelXtlkpdxYjqUce',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState(initialFormState);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const validateForm = () => {
    const name = formState.name.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim();
    const message = formState.message.trim();

    if (!name || !email || !subject || !message) {
      setErrorMessage('Please fill in all required fields.');
      setSuccessMessage('');
      return false;
    }

    if (!EMAIL_REGEX.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      setSuccessMessage('');
      return false;
    }

    if (!EMAILJS_CONFIG.serviceId || !EMAILJS_CONFIG.templateId || !EMAILJS_CONFIG.publicKey) {
      setErrorMessage('Email service is not configured. Please try again later.');
      setSuccessMessage('');
      console.error('Missing EmailJS environment variables.');
      return false;
    }

    setErrorMessage('');
    return true;
  };

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isLoading) return;
    if (!validateForm()) return;
    if (!form.current) return;

    setIsLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        form.current,
        {
          publicKey: EMAILJS_CONFIG.publicKey,
        },
      );

      setSuccessMessage('Message sent successfully!');
      setFormState(initialFormState);
      form.current.reset();
    } catch (error) {
      console.error('EmailJS send failed:', error);
      setErrorMessage('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold font-display md:text-5xl">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="mx-auto h-1 w-20 rounded-full bg-primary" />
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-5 md:p-6">
              <h3 className="mb-5 text-xl font-bold md:text-2xl">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-center gap-3 group">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-bg-dark">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Email</p>
                    <p className="text-base font-bold md:text-lg">kumaragurup45@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/10 text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-bg-dark">
                    <Phone size={22} />
                  </div>
                  <div>
                    <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Phone</p>
                    <p className="text-base font-bold md:text-lg">+91 91 5012 8767</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/10 text-fuchsia-400 transition-all duration-300 group-hover:bg-fuchsia-400 group-hover:text-bg-dark">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Location</p>
                    <p className="text-base font-bold md:text-lg">Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 md:p-6">
              <h3 className="mb-5 text-xl font-bold md:text-2xl">Follow Me</h3>
              <div className="flex gap-4">
                {[
                  { icon: <Github size={20} />, href: 'https://github.com/kumaragurup45-IT', label: 'GitHub', color: 'hover:text-primary' },
                  { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/kumaraguru45-IT', label: 'LinkedIn', color: 'hover:text-blue-400' },
                  { icon: <Twitter size={20} />, href: 'https://x.com/Kumaraguru81986', label: 'Twitter', color: 'hover:text-sky-400' }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -6, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/10 text-white/65 ${social.color} transition-all duration-300 hover:border-primary/50 hover:bg-white/15 hover:shadow-[0_0_22px_rgba(0,255,200,0.18)]`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              ref={form}
              onSubmit={sendEmail}
              className="glass-card rounded-2xl p-5 md:p-6"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/8 px-4 text-sm font-semibold text-white/90 transition-colors placeholder:text-white/38 focus:border-primary/60 focus:outline-none md:h-12 md:text-base"
                    placeholder="Guru"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/8 px-4 text-sm font-semibold text-white/90 transition-colors placeholder:text-white/38 focus:border-primary/60 focus:outline-none md:h-12 md:text-base"
                    placeholder="guru@example.com"
                  />
                </div>
              </div>
              <div className="mt-5 space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Subject</label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="h-11 w-full rounded-xl border border-white/10 bg-white/8 px-4 text-sm font-semibold text-white/90 transition-colors placeholder:text-white/38 focus:border-primary/60 focus:outline-none md:h-12 md:text-base"
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="mt-5 space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="min-h-[120px] w-full resize-none rounded-xl border border-white/10 bg-white/8 px-4 py-3 text-sm font-semibold text-white/90 transition-colors placeholder:text-white/38 focus:border-primary/60 focus:outline-none md:text-base"
                  placeholder="Tell me about your project..."
                />
              </div>
              {successMessage && (
                <p className="mt-4 text-sm font-medium text-primary" role="status" aria-live="polite">
                  {successMessage}
                </p>
              )}
              {errorMessage && (
                <p className="mt-4 text-sm font-medium text-red-400" role="alert" aria-live="assertive">
                  {errorMessage}
                </p>
              )}
              <motion.button
                whileHover={isLoading ? undefined : { scale: 1.02 }}
                whileTap={isLoading ? undefined : { scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-bg-dark shadow-[0_0_32px_rgba(0,245,255,0.38)] transition-all hover:shadow-[0_0_42px_rgba(0,245,255,0.58)] disabled:cursor-not-allowed disabled:opacity-60 md:text-base"
              >
                {isLoading ? 'Sending...' : 'Send Message'} <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
