import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flag, Instagram, Twitter, Mail, AlertTriangle } from 'lucide-react';
import { isBackendEnabled, supabase } from '../lib/supabase';

const BACKEND_DISABLED_NOTICE = 'Lead and newsletter submissions are temporarily unavailable while we complete backend setup. Please check back shortly.';
const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/golfmallorca/',
  x: 'https://x.com/golfmallorca',
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'disabled'>('idle');

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    if (!isBackendEnabled || !supabase) {
      setStatus('disabled');
      return;
    }
    setStatus('loading');
    const { error } = await supabase.from('newsletter_subscribers').insert({ email });
    if (error) {
      if (error.code === '23505') {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } else {
      setStatus('success');
    }
    setEmail('');
  };

  return (
    <footer className="bg-fairway-900 text-white">
      <div className="container-site px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Flag className="w-6 h-6 text-accent-300" />
              <span className="font-heading font-bold text-lg">Golf Mallorca</span>
            </Link>
            <p className="text-fairway-200 text-sm leading-relaxed mb-6">
              Free matching service connecting you with the best golf courses, lessons, holidays, and tournaments in Mallorca.
            </p>
            <div className="flex gap-4">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-fairway-300 hover:text-accent-300 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer" aria-label="X / Twitter" className="text-fairway-300 hover:text-accent-300 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="mailto:hello@golfmallorca.ai" aria-label="Email" className="text-fairway-300 hover:text-accent-300 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-fairway-300 mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/courses', label: 'Courses & Clubs' },
                { to: '/lessons', label: 'Lessons & Coaching' },
                { to: '/holidays', label: 'Holidays & Packages' },
                { to: '/tournaments', label: 'Tournaments & Events' },
                { to: '/faq', label: 'FAQ' },
                { to: '/blog', label: 'Blog' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-fairway-200 hover:text-accent-300 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-fairway-300 mb-4">Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/privacy" className="text-fairway-200 hover:text-accent-300 transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy#ai-disclosure" className="text-fairway-200 hover:text-accent-300 transition-colors text-sm">
                  AI Disclosure
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-fairway-200 hover:text-accent-300 transition-colors text-sm">
                  Get Matched Free
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-fairway-300 mb-4">Newsletter</h4>
            <p className="text-fairway-200 text-sm mb-4">
              Get golf tips, deals, and Mallorca updates delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                disabled={!isBackendEnabled}
                className="flex-1 px-3 py-2 rounded-md bg-fairway-800 border border-fairway-700 text-white placeholder:text-fairway-400 text-sm focus:outline-none focus:ring-2 focus:ring-accent-400"
              />
              <button
                type="submit"
                disabled={!isBackendEnabled || status === 'loading'}
                className="px-4 py-2 bg-accent-300 text-fairway-900 font-semibold rounded-md text-sm hover:bg-accent-400 transition-colors disabled:opacity-60"
              >
                {status === 'loading' ? '...' : 'Join'}
              </button>
            </form>
            {status === 'success' && (
              <p className="text-accent-300 text-xs mt-2">Subscribed successfully.</p>
            )}
            {status === 'error' && (
              <p className="text-red-400 text-xs mt-2">Something went wrong. Try again.</p>
            )}
            {(!isBackendEnabled || status === 'disabled') && (
              <p className="text-amber-300 text-xs mt-2">{BACKEND_DISABLED_NOTICE}</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-fairway-800">
        <div className="container-site px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-start gap-3 bg-fairway-800/50 rounded-lg p-4 mb-6">
            <AlertTriangle className="w-5 h-5 text-sand-400 flex-shrink-0 mt-0.5" />
            <p className="text-fairway-300 text-xs leading-relaxed">
              <span className="font-semibold text-sand-400">AI Content Disclaimer:</span> Content on this website has been created with the assistance of artificial intelligence. While we strive for accuracy, we recommend verifying all information independently before making decisions. Golf Mallorca acts as a matching service and is not directly affiliated with the golf courses, academies, or holiday providers listed. Prices, availability, and details are subject to change. This disclosure is made in compliance with EU AI Act transparency requirements.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-fairway-400 text-xs">
              &copy; {new Date().getFullYear()} Golf Mallorca (golfmallorca.ai). All rights reserved.
            </p>
            <p className="text-fairway-500 text-xs">
              Mallorca, Balearic Islands, Spain
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
