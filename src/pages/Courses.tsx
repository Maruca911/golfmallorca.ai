import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Filter } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { courses, regions } from '../data/courses';

export default function Courses() {
  const [activeRegion, setActiveRegion] = useState('all');

  const filtered = activeRegion === 'all'
    ? courses
    : courses.filter((c) => c.region === activeRegion);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best Golf Courses in Mallorca',
    description: 'Complete guide to golf courses across Mallorca, from championship layouts to budget-friendly options.',
    numberOfItems: courses.length,
    itemListElement: courses.map((course, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SportsActivityLocation',
        name: course.name,
        address: { '@type': 'PostalAddress', addressLocality: course.location, addressRegion: 'Mallorca, Balearic Islands', addressCountry: 'ES' },
        description: course.description,
      },
    })),
  };

  return (
    <main className="pt-20">
      <SEOHead
        title="Best Golf Courses Mallorca - Book Your Tee Time | Golf Mallorca"
        description="Explore 28+ golf courses across Mallorca. From Son Gual and Alcanada to budget-friendly options. Compare features, prices, and locations. Free matching service."
        path="/courses"
        structuredData={structuredData}
      />

      <section className="relative py-20 md:py-28 bg-fairway-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/54123/pexels-photo-54123.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
        />
        <div className="relative container-site px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-fairway-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Courses & Clubs</span>
          </nav>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">
            Best Golf Courses Mallorca
          </h1>
          <p className="text-fairway-200 text-lg max-w-2xl">
            From championship courses like Son Gual and Alcanada to budget-friendly options at Maioris and Pollensa. Find and compare golf courses across the island.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
            {regions.map((r) => (
              <button
                key={r.value}
                onClick={() => setActiveRegion(r.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeRegion === r.value
                    ? 'bg-fairway-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-fairway-50 hover:text-fairway-700'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filtered.map((course) => (
              <article key={course.slug} className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={course.image}
                    alt={`${course.name} golf course in ${course.location}, Mallorca`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-fairway-700 text-xs font-semibold">{course.holes} holes</span>
                  </div>
                  <div className="absolute top-3 right-3 bg-fairway-600/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-white text-xs font-semibold">{course.greenFeeRange}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-lg text-fairway-800 mb-1">{course.name}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                    <MapPin className="w-3.5 h-3.5" />
                    {course.location}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{course.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {course.features.map((f) => (
                      <span key={f} className="px-2.5 py-0.5 bg-fairway-50 text-fairway-700 text-xs rounded-full">{f}</span>
                    ))}
                  </div>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="text-fairway-600 font-semibold text-sm inline-flex items-center gap-1 hover:text-fairway-700 transition-colors"
                  >
                    View Course Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mb-16">
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-fairway-800 mb-6">
              Golf Courses Mallorca Comparison Table
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-fairway-50">
                    <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Course</th>
                    <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Location</th>
                    <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Holes</th>
                    <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Key Features</th>
                    <th className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">Green Fees</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course, i) => (
                    <tr key={course.slug} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-medium"><Link to={`/courses/${course.slug}`} className="text-fairway-700 hover:text-fairway-500 transition-colors">{course.name}</Link></td>
                      <td className="px-4 py-3 text-gray-600">{course.location}</td>
                      <td className="px-4 py-3 text-gray-600">{course.holes}</td>
                      <td className="px-4 py-3 text-gray-600">{course.features.slice(0, 2).join(', ')}</td>
                      <td className="px-4 py-3 font-medium text-fairway-700">{course.greenFeeRange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-fairway-50 rounded-2xl p-8 md:p-10 mb-16">
            <h2 className="font-heading font-bold text-2xl text-fairway-800 mb-4">
              Map: Golf Courses Across Mallorca
            </h2>
            <p className="text-gray-600 mb-6">
              Mallorca's golf courses span the entire island. From courses near Palma airport like Son Antem, to the northern coast at Alcanada, and the quiet eastern courses at Capdepera and Vall d'Or.
            </p>
            <div className="rounded-xl overflow-hidden shadow-md">
              <iframe
                title="Golf courses in Mallorca map"
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d197952.5!2d2.85!3d39.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sgolf+courses+mallorca!5e0!3m2!1sen!2ses"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="bg-sand-50 rounded-2xl p-8 md:p-10">
            <h3 className="font-heading font-bold text-xl text-fairway-800 mb-3">Guru Tips: Sustainable Golf in Mallorca</h3>
            <p className="text-gray-600 leading-relaxed">
              Many courses in Mallorca are committed to eco-friendly practices, including water recycling, native habitat preservation, and reduced chemical usage. When choosing a course, ask about their sustainability initiatives. Courses like Alcanada and Son Gual are recognized leaders in environmental stewardship among European golf venues.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Find Your Ideal Course in Mallorca"
        subtitle="Tell us your preferences and we will match you with the best courses for your skill level and budget."
        buttonText="Match Courses & Clubs"
      />
    </main>
  );
}
