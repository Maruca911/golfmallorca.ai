import { useState } from 'react';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { isBackendEnabled, supabase } from '../lib/supabase';

const BACKEND_DISABLED_NOTICE = 'Lead and newsletter submissions are temporarily unavailable while we complete backend setup. Please check back shortly.';

interface MatchingFormProps {
  defaultInterest?: string;
  compact?: boolean;
}

const interestOptions = [
  { value: 'courses', label: 'Courses & Tee Times' },
  { value: 'lessons', label: 'Lessons & Coaching' },
  { value: 'holidays', label: 'Holidays & Packages' },
  { value: 'tournaments', label: 'Tournaments & Events' },
];

const handicapOptions = [
  { value: 'beginner', label: 'Beginner (no handicap)' },
  { value: 'intermediate', label: 'Intermediate (18\u201336)' },
  { value: 'advanced', label: 'Advanced (5\u201318)' },
  { value: 'pro', label: 'Pro / Low Handicap (0\u20135)' },
];

const budgetOptions = [
  { value: 'budget', label: 'Budget (\u20ac30\u2013\u20ac70)' },
  { value: 'mid', label: 'Mid-Range (\u20ac70\u2013\u20ac120)' },
  { value: 'premium', label: 'Premium (\u20ac120+)' },
  { value: 'flexible', label: 'Flexible' },
];

const locationOptions = [
  { value: '', label: 'No preference' },
  { value: 'palma', label: 'Palma Area' },
  { value: 'calvia', label: 'Calvia / Southwest' },
  { value: 'alcudia', label: 'Alcudia / North' },
  { value: 'east', label: 'East Coast' },
  { value: 'south', label: 'South' },
];

export default function MatchingForm({ defaultInterest = '', compact = false }: MatchingFormProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    interest_type: defaultInterest,
    name: '',
    email: '',
    phone: '',
    preferred_contact: 'email',
    handicap_level: 'beginner',
    budget_range: 'flexible',
    location_preference: '',
    group_size: '',
    preferred_dates: '',
    additional_notes: '',
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isBackendEnabled || !supabase) {
      return;
    }
    setLoading(true);
    const { error } = await supabase.from('leads').insert(form);
    setLoading(false);
    if (!error) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className={`bg-fairway-50 rounded-2xl ${compact ? 'p-6' : 'p-8 md:p-12'} text-center`}>
        <CheckCircle className="w-16 h-16 text-fairway-500 mx-auto mb-4" />
        <h3 className="font-heading font-bold text-2xl text-fairway-800 mb-2">
          You're Matched!
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          We will send you 3 personalized golf options within 24 hours via {form.preferred_contact === 'whatsapp' ? 'WhatsApp' : 'email'}. No cost, no obligation.
        </p>
      </div>
    );
  }

  const totalSteps = compact ? 2 : 3;

  return (
    <form onSubmit={handleSubmit} className={`bg-white rounded-2xl shadow-xl ${compact ? 'p-6' : 'p-8 md:p-12'}`}>
      <fieldset disabled={!isBackendEnabled} className={!isBackendEnabled ? 'opacity-70' : ''}>
      <div className="flex items-center gap-2 mb-8">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div key={i} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step > i + 1 ? 'bg-fairway-500 text-white' : step === i + 1 ? 'bg-accent-300 text-fairway-900' : 'bg-gray-200 text-gray-500'
            }`}>
              {step > i + 1 ? '\u2713' : i + 1}
            </div>
            {i < totalSteps - 1 && (
              <div className={`flex-1 h-0.5 ${step > i + 1 ? 'bg-fairway-500' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">What are you looking for?</label>
            <div className="grid grid-cols-2 gap-3">
              {interestOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update('interest_type', opt.value)}
                  className={`px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all ${
                    form.interest_type === opt.value
                      ? 'border-fairway-500 bg-fairway-50 text-fairway-700'
                      : 'border-gray-200 text-gray-600 hover:border-fairway-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Your skill level</label>
            <select
              value={form.handicap_level}
              onChange={(e) => update('handicap_level', e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
            >
              {handicapOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Budget</label>
              <select
                value={form.budget_range}
                onChange={(e) => update('budget_range', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
              >
                {budgetOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred area</label>
              <select
                value={form.location_preference}
                onChange={(e) => update('location_preference', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
              >
                {locationOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={() => form.interest_type && setStep(2)}
            disabled={!form.interest_type}
            className="btn-secondary w-full disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                required
                placeholder="John Smith"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                required
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone (optional)</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="+34 600 000 000"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Contact via</label>
              <div className="flex gap-3">
                {['email', 'whatsapp'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => update('preferred_contact', method)}
                    className={`flex-1 px-4 py-3 rounded-lg border-2 text-sm font-medium capitalize transition-all ${
                      form.preferred_contact === method
                        ? 'border-fairway-500 bg-fairway-50 text-fairway-700'
                        : 'border-gray-200 text-gray-600 hover:border-fairway-300'
                    }`}
                  >
                    {method === 'whatsapp' ? 'WhatsApp' : 'Email'}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {!compact && (
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1">
                Back
              </button>
              <button
                type="button"
                onClick={() => form.name && form.email && setStep(3)}
                disabled={!form.name || !form.email}
                className="btn-secondary flex-1 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
          {compact && (
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1">
                Back
              </button>
              <button
                type="submit"
                disabled={loading || !form.name || !form.email}
                className="btn-primary flex-1 disabled:opacity-40"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-4 h-4 mr-2" /> Get Matched</>}
              </button>
            </div>
          )}
        </div>
      )}

      {step === 3 && !compact && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Group size</label>
              <input
                type="text"
                value={form.group_size}
                onChange={(e) => update('group_size', e.target.value)}
                placeholder="e.g. 2 players"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred dates</label>
              <input
                type="text"
                value={form.preferred_dates}
                onChange={(e) => update('preferred_dates', e.target.value)}
                placeholder="e.g. March 15-22, 2026"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Anything else we should know?</label>
            <textarea
              value={form.additional_notes}
              onChange={(e) => update('additional_notes', e.target.value)}
              rows={3}
              placeholder="Special requests, accessibility needs, experience level details..."
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-fairway-400 focus:border-transparent resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="btn-outline flex-1">
              Back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 disabled:opacity-40"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-4 h-4 mr-2" /> Get Matched Free</>}
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-4 text-center">
        Free service. No spam. We match you with vetted golf providers in Mallorca.
      </p>
      </fieldset>
      {!isBackendEnabled && (
        <p className="text-amber-700 text-sm mt-3">{BACKEND_DISABLED_NOTICE}</p>
      )}
    </form>
  );
}
