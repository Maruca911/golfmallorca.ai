import { Link } from 'react-router-dom';
import { ArrowRight, Star, Plane, Sun, Wallet, Users } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { holidays } from '../data/holidays';

const typeBadge = {
  luxury: { bg: 'bg-bunker-100 text-bunker-600', label: 'Luxury' },
  'mid-range': { bg: 'bg-fairway-50 text-fairway-700', label: 'Mid-Range' },
  budget: { bg: 'bg-accent-100 text-fairway-800', label: 'Budget' },
  custom: { bg: 'bg-sand-200 text-bunker-600', label: 'Custom' },
};

const travelerTypes = [
  { icon: Star, title: 'Luxury Golf Resorts Mallorca', desc: 'Son Vida, Carrossa, The Donna Portals. Five-star hotels with premium course access, spa, and fine dining. From \u20ac300/night.' },
  { icon: Wallet, title: 'Cheap Golf Mallorca', desc: 'Off-peak deals, budget courses like Maioris and Pollensa, and value packages. Golf breaks from \u20ac200 for a weekend.' },
  { icon: Users, title: 'Family Golf Mallorca', desc: 'Packages with family-friendly activities, junior coaching, and courses that welcome younger players.' },
  { icon: Sun, title: 'Winter Golf Mallorca', desc: 'Mild 12\u201318\u00b0C temperatures, open courses, and lower green fees. The perfect off-season escape.' },
];

export default function Holidays() {
  return (
    <main className="pt-20">
      <SEOHead
        title="Golf Holidays Mallorca - Breaks & Packages for All Levels | Golf Mallorca"
        description="Explore golf holidays and packages in Mallorca. From budget breaks to luxury resorts. Golfbreaks, Your Golf Travel, Carrossa & more. Free matching service."
        path="/holidays"
      />

      <section className="relative py-20 md:py-28 bg-bunker-600">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/261043/pexels-photo-261043.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
        />
        <div className="relative container-site px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-bunker-200 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Holidays & Packages</span>
          </nav>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">
            Golf Holidays Mallorca
          </h1>
          <p className="text-bunker-100 text-lg max-w-2xl">
            Breaks and packages for all levels. From budget weekend getaways to luxury all-inclusive golf holidays in the Mediterranean sun.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <h2 className="font-heading font-bold text-3xl text-fairway-800 mb-4">
            Golf Breaks and Packages in Mallorca
          </h2>
          <p className="text-gray-600 text-lg mb-10 max-w-3xl">
            Mallorca offers golf holiday packages to suit every budget and taste. Whether you want a quick weekend break with a couple of rounds, or a week-long luxury retreat with daily golf, spa treatments, and fine dining, the options are extensive. Packages typically include accommodation, green fees, and sometimes airport transfers and club hire.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {travelerTypes.map((t) => (
              <div key={t.title} className="bg-sand-50 rounded-xl p-6">
                <t.icon className="w-8 h-8 text-bunker-500 mb-4" />
                <h3 className="font-heading font-bold text-lg text-fairway-800 mb-2">{t.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="font-heading font-bold text-2xl md:text-3xl text-fairway-800 mb-6">
            Golf Holiday Providers Comparison
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 mb-16">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-fairway-50">
                  <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Provider</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Duration</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Highlights</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Type</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">From</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((h, i) => {
                  const badge = typeBadge[h.type];
                  return (
                    <tr key={h.provider} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-medium text-fairway-800">{h.provider}</td>
                      <td className="px-4 py-3 text-gray-600">{h.duration}</td>
                      <td className="px-4 py-3 text-gray-600">{h.highlights.slice(0, 2).join(', ')}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badge.bg}`}>{badge.label}</span></td>
                      <td className="px-4 py-3 font-semibold text-fairway-700">{h.priceFrom}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {holidays.map((h) => {
              const badge = typeBadge[h.type];
              return (
                <div key={h.provider} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading font-bold text-lg text-fairway-800">{h.provider}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.bg}`}>{badge.label}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                    <Plane className="w-3.5 h-3.5" />
                    {h.duration}
                  </div>
                  <ul className="space-y-1.5 mb-4">
                    {h.highlights.map((hl) => (
                      <li key={hl} className="text-gray-600 text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-fairway-400 mt-1.5 flex-shrink-0" />
                        {hl}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="text-fairway-600 font-bold">From {h.priceFrom}/night</span>
                    <Link
                      to="/signup"
                      className="text-fairway-600 font-semibold text-sm inline-flex items-center gap-1 hover:text-fairway-700 transition-colors"
                    >
                      Match This Package <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-accent-50 rounded-2xl p-8 md:p-10">
            <h3 className="font-heading font-bold text-xl text-fairway-800 mb-3">Tips: Finding Cheap Golf in Mallorca</h3>
            <p className="text-gray-600 leading-relaxed">
              For the best value, consider travelling during the off-peak season (November through February, excluding Christmas/New Year). Twilight rates offer 30-50% savings at most courses. Multi-round packages through providers like SeeMallorca and Simply Mallorca Golf typically include discounts. Budget-friendly courses such as Golf Maioris, Golf Pollensa, and Golf Park Puntiro offer quality rounds from just \u20ac30\u2013\u20ac80.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Plan Your Golf Holiday in Mallorca"
        subtitle="Tell us your dates, budget, and interests. We curate the best holiday packages for you within 24 hours."
        buttonText="Match Holidays"
        variant="earthy"
      />
    </main>
  );
}
