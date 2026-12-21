import React, { useState } from 'react';
import { Check, Copy, Mail, Send, User } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { Eyebrow } from './Eyebrow';
import { PillButton } from './PillButton';

export const Contact: React.FC = () => {
  const { profile } = PORTFOLIO;
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('Please complete all fields before sending.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus(`Draft prepared for ${profile.email} in your email client.`);
  };

  return (
    <section id="contact" className="bg-[#F2F2F7] px-4 py-16 xs:px-5 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow lead="Get in" bold="Touch" />
        <h2 className="text-[1.85rem] font-bold leading-tight tracking-[-0.035em] text-[#0C0C0C] xs:text-4xl sm:text-5xl">
          Ready to talk?
          <br />
          I&apos;m a quick responder.
        </h2>

        <div className="mt-10 rounded-[24px] bg-white p-5 text-left shadow-sm sm:rounded-[32px] sm:p-10">
          <div className="flex flex-col items-stretch gap-3 border-b border-[#E5E5EB] pb-7 xs:flex-row xs:flex-wrap xs:items-center xs:justify-center">
            <PillButton
              label="Email Me Directly"
              href={`mailto:${profile.email}`}
              variant="blue"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-12 min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#E5E5EB] bg-[#F2F2F7] px-5 text-sm font-medium text-[#1C1C1E] transition-colors hover:bg-[#E6E6EF] xs:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#009963]" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#636366]" />
                  Copy Email
                </>
              )}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative">
                <User className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-[#8E8E93]" />
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-2xl bg-[#F2F2F7] py-3.5 pl-11 pr-4 text-base text-[#1C1C1E] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#007AFF] sm:py-3 sm:text-sm"
                />
              </div>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-[#8E8E93]" />
                <input
                  type="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-2xl bg-[#F2F2F7] py-3.5 pl-11 pr-4 text-base text-[#1C1C1E] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#007AFF] sm:py-3 sm:text-sm"
                />
              </div>
            </div>

            <textarea
              rows={4}
              placeholder="Tell me about the role, internship, or project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full resize-none rounded-2xl bg-[#F2F2F7] px-4 py-3.5 text-base text-[#1C1C1E] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#007AFF] sm:py-3 sm:text-sm"
            />

            {status && (
              <p className="text-center text-xs font-medium text-[#007AFF]">{status}</p>
            )}

            <button
              type="submit"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#1C1C1E] py-3 text-sm font-semibold text-[#1C1C1E] transition-colors hover:bg-[#1C1C1E] hover:text-white"
            >
              Send Message
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
