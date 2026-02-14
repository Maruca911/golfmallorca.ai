import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Users, User, GraduationCap, Baby } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { academies } from '../data/coaches';

const lessonTypes = [
  { icon: User, title: 'Private Lessons', price: '\u20ac70\u2013\u20ac120/hour', desc: 'One-on-one instruction tailored to your specific game. Ideal for focused improvement on particular aspects of your golf.' },
  { icon: Users, title: 'Group Lessons', price: '\u20ac50\u2013\u20ac80/session', desc: 'Learn in small groups of 2\u20136 players. A social and cost-effective way to improve, with plenty of individual attention.' },
  { icon: GraduationCap, title: 'Beginner Programs', price: '\u20ac50\u2013\u20ac90/session', desc: 'Structured introductory courses covering grip, stance, swing basics, and course etiquette. No experience needed.' },
  { icon: Baby, title: 'Family & Junior', price: '\u20ac40\u2013\u20ac70/session', desc: 'Fun, age-appropriate coaching for young players and family groups. Many academies offer junior holiday camps.' },
];

export default function Lessons() {
  return (
    <main className="pt-20">
      <SEOHead
        title="Golf Lessons Mallorca - Private, Group & Beginner Coaching | Golf Mallorca"
        description="Find expert golf lessons in Mallorca at top academies. Private coaching, group sessions, and beginner programs. Swiss Golf School, Son Antem, Birdgolf & more. From \u20ac50/hour."
        path="/lessons"
      />

      <section className="relative py-20 md:py-28 bg-fairway-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/1325735/pexels-photo-1325735.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
        />
        <div className="relative container-site px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-fairway-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Lessons & Coaching</span>
          </nav>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">
            Golf Lessons Mallorca
          </h1>
          <p className="text-fairway-200 text-lg max-w-2xl">
            Private, group, and beginner coaching at Mallorca's top academies. From first-time players to advanced technique refinement, find the right coach for your game.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <h2 className="font-heading font-bold text-3xl text-fairway-800 mb-4">
            Golf Lessons in Mallorca for Every Level
          </h2>
          <p className="text-gray-600 text-lg mb-10 max-w-3xl">
            Whether you have never held a club or you are working toward a single-figure handicap, Mallorca's golf academies offer world-class instruction in stunning surroundings. Lessons are available in English, German, and Spanish.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {lessonTypes.map((type) => (
              <div key={type.title} className="bg-fairway-50 rounded-xl p-6">
                <type.icon className="w-8 h-8 text-fairway-600 mb-4" />
                <h3 className="font-heading font-bold text-lg text-fairway-800 mb-1">{type.title}</h3>
                <p className="text-fairway-600 font-semibold text-sm mb-3">{type.price}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="font-heading font-bold text-3xl text-fairway-800 mb-8">
            Golf Academies and Coaches in Mallorca
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {academies.map((academy) => (
              <article key={academy.name} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <h3 className="font-heading font-bold text-xl text-fairway-800 mb-1">{academy.name}</h3>
                <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  {academy.location}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{academy.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {academy.specialties.map((s) => (
                    <span key={s} className="px-2.5 py-0.5 bg-accent-50 text-fairway-700 text-xs rounded-full">{s}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-fairway-600 font-semibold text-sm">{academy.priceRange}</span>
                  <Link
                    to="/signup"
                    className="text-fairway-600 font-semibold text-sm inline-flex items-center gap-1 hover:text-fairway-700 transition-colors"
                  >
                    Match This Coach <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-sand-50 rounded-2xl p-8 md:p-10">
            <h3 className="font-heading font-bold text-xl text-fairway-800 mb-3">Pricing Guide: Golf Lessons in Mallorca</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-sand-300">
                    <th className="text-left py-3 pr-4 font-heading font-semibold text-fairway-800">Lesson Type</th>
                    <th className="text-left py-3 pr-4 font-heading font-semibold text-fairway-800">Duration</th>
                    <th className="text-left py-3 pr-4 font-heading font-semibold text-fairway-800">Price Range</th>
                    <th className="text-left py-3 font-heading font-semibold text-fairway-800">Best For</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr className="border-b border-sand-200"><td className="py-3 pr-4 font-medium">Private</td><td className="py-3 pr-4">60 min</td><td className="py-3 pr-4">\u20ac70\u2013\u20ac120</td><td className="py-3">Focused improvement</td></tr>
                  <tr className="border-b border-sand-200"><td className="py-3 pr-4 font-medium">Group (2\u20136)</td><td className="py-3 pr-4">90 min</td><td className="py-3 pr-4">\u20ac50\u2013\u20ac80</td><td className="py-3">Social learning</td></tr>
                  <tr className="border-b border-sand-200"><td className="py-3 pr-4 font-medium">Beginner course</td><td className="py-3 pr-4">3\u20135 sessions</td><td className="py-3 pr-4">\u20ac150\u2013\u20ac350</td><td className="py-3">Complete beginners</td></tr>
                  <tr><td className="py-3 pr-4 font-medium">Junior/Family</td><td className="py-3 pr-4">45\u201360 min</td><td className="py-3 pr-4">\u20ac40\u2013\u20ac70</td><td className="py-3">Young and family groups</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Find Your Ideal Golf Coach in Mallorca"
        subtitle="Tell us your level, goals, and preferred location. We match you with the right academy within 24 hours."
        buttonText="Match Coaches"
      />
    </main>
  );
}
