import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { faqs, faqCategories } from '../data/faqs';

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <h3 className="font-heading font-semibold text-base md:text-lg text-fairway-800 pr-4">
          {question}
        </h3>
        <ChevronDown className={`w-5 h-5 text-fairway-500 flex-shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="pb-5 pr-10">
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = faqs.filter((faq) => {
    const matchCat = activeCategory === 'All' || faq.category === activeCategory;
    const matchSearch = !searchQuery || faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="pt-20">
      <SEOHead
        title="Golf Mallorca FAQ - Courses, Holidays, Lessons & More | Golf Mallorca"
        description="Answers to frequently asked questions about golf in Mallorca. Courses, holidays, lessons, tournaments, club hire, prices, and more. 45+ detailed answers."
        path="/faq"
        structuredData={structuredData}
      />

      <section className="relative py-20 md:py-28 bg-fairway-800">
        <div className="relative container-site px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-fairway-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">FAQ</span>
          </nav>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">
            Golf Mallorca FAQ
          </h1>
          <p className="text-fairway-200 text-lg max-w-2xl">
            Answers to your questions about golf courses, holidays, lessons, tournaments, and more in Mallorca.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site max-w-4xl">
          <div className="mb-8">
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FAQs..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 text-gray-700 focus:ring-2 focus:ring-fairway-400 focus:border-transparent"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', ...faqCategories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-fairway-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-fairway-50 hover:text-fairway-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 divide-y-0 px-6">
            {filtered.length > 0 ? (
              filtered.map((faq) => (
                <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
              ))
            ) : (
              <div className="py-12 text-center">
                <p className="text-gray-500">No matching questions found. Try a different search or category.</p>
              </div>
            )}
          </div>

          <div className="mt-16 bg-fairway-50 rounded-2xl p-8 md:p-10 text-center">
            <h2 className="font-heading font-bold text-2xl text-fairway-800 mb-3">Still Have Questions?</h2>
            <p className="text-gray-600 mb-6 max-w-lg mx-auto">
              Cannot find the answer you are looking for? Send us your question or use our free matching service for personalized help.
            </p>
            <Link to="/signup" className="btn-primary">
              Ask Us Anything
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
