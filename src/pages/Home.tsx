import { Link } from 'react-router-dom';
import {
  ArrowRight, MapPin, Users, Award, Shield, Sun,
  ClipboardList, Search, MessageCircle, ChevronRight,
  TreePine, GraduationCap, Plane, Trophy,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { courses } from '../data/courses';

const featuredCourses = courses.slice(0, 6);

const steps = [
  {
    icon: ClipboardList,
    title: 'Submit Your Preferences',
    description: 'Tell us what you are looking for: courses, lessons, holidays, or tournaments. Share your skill level, budget, and preferred area in Mallorca.',
  },
  {
    icon: Search,
    title: 'We Find Your Best Matches',
    description: 'Our team reviews your request and curates 3 personalized options from our vetted network of golf providers across the island.',
  },
  {
    icon: MessageCircle,
    title: 'Connect and Book',
    description: 'Receive your tailored recommendations within 24 hours via email or WhatsApp. Choose your favourite and book directly.',
  },
];

const trustSignals = [
  { icon: Shield, text: 'Vetted by Golf Experts' },
  { icon: Award, text: 'Free Matching Service' },
  { icon: Sun, text: '24-Hour Response' },
  { icon: MapPin, text: '28+ Courses Covered' },
];

const quickLinks = [
  { to: '/courses', icon: TreePine, title: 'Courses & Clubs', desc: 'Explore 28+ golf courses across Mallorca' },
  { to: '/lessons', icon: GraduationCap, title: 'Lessons & Coaching', desc: 'Find expert coaching for all skill levels' },
  { to: '/holidays', icon: Plane, title: 'Holidays & Packages', desc: 'Golf breaks from budget to luxury' },
  { to: '/tournaments', icon: Trophy, title: 'Tournaments & Events', desc: 'Competitions and social events in 2026' },
];

export default function Home() {
  return (
    <main>
      <SEOHead
        title="Golf Mallorca: Courses, Holidays, Lessons & Tournaments | Free Matching"
        description="Find the best golf courses, holidays, lessons, and tournaments in Mallorca. Free matching service — get 3 personalized options in 24 hours. Palma, Alcudia, Calvia & more."
        path="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Golf Mallorca',
          url: 'https://golfmallorca.ai',
          description: 'Free golf matching service in Mallorca',
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://golfmallorca.ai/courses?q={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        }}
      />

      <section className="relative min-h-[90vh] md:min-h-screen flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/1325723/pexels-photo-1325723.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-fairway-900/80 via-fairway-800/70 to-fairway-900/85" />
        </div>
        <div className="relative container-site px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="max-w-3xl">
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
              Golf Mallorca: Find Courses, Lessons, Holidays & Tournaments in Palma and Beyond
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl">
              Discover the best golf courses in Mallorca with our free matching service. Whether you seek golf holidays, lessons, or tournaments, we curate 3 personalized options for you within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/signup" className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">
                Get Matched Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/courses" className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-heading font-semibold rounded-lg hover:bg-white/10 transition-all">
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {trustSignals.map((signal) => (
              <div key={signal.text} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-fairway-50 flex items-center justify-center mb-3">
                  <signal.icon className="w-6 h-6 text-fairway-600" />
                </div>
                <span className="font-heading font-semibold text-sm text-gray-700">{signal.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-sand-50">
        <div className="container-site">
          <div className="text-center mb-14">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-fairway-800 mb-4">
              Why Choose Golf Mallorca?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We connect golfers of all levels with the best experiences across the island. From cheap golf in Mallorca to luxury resorts, we cover it all.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, title: 'Tailored to Every Level', desc: 'From beginners seeking their first lesson to pros looking for championship courses. Budget-friendly or luxury, we match your needs.' },
              { icon: MapPin, title: 'Island-Wide Coverage', desc: 'Golf in Alcudia, Capdepera, Pollensa, Calvia, near Palma airport, and across the island. We know every corner of Mallorca.' },
              { icon: Users, title: 'Family & Group Friendly', desc: 'Family golf in Mallorca is a wonderful experience. We find options that work for everyone, including non-golfing companions.' },
              { icon: Sun, title: 'Year-Round Play', desc: 'Winter golf in Mallorca is exceptional, with mild temperatures and 300 days of sunshine. Play year-round on world-class courses.' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-fairway-50 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-fairway-600" />
                </div>
                <h3 className="font-heading font-bold text-lg text-fairway-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="text-center mb-14">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-fairway-800 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto text-lg">
              Three simple steps to your perfect golf experience in Mallorca.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <div key={step.title} className="relative text-center">
                <div className="w-16 h-16 rounded-full bg-accent-300 flex items-center justify-center mx-auto mb-6">
                  <span className="font-heading font-bold text-xl text-fairway-900">{i + 1}</span>
                </div>
                <step.icon className="w-8 h-8 text-fairway-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl text-fairway-800 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
                {i < steps.length - 1 && (
                  <ChevronRight className="hidden md:block absolute top-8 -right-6 w-8 h-8 text-fairway-300" />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/signup" className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">
              Get Matched Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-sand-50">
        <div className="container-site">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-fairway-800 mb-2">
                Featured Golf Courses in Mallorca
              </h2>
              <p className="text-gray-600 text-lg">
                A selection from over 28 courses across the island.
              </p>
            </div>
            <Link to="/courses" className="hidden md:flex items-center gap-1 text-fairway-600 font-semibold hover:text-fairway-700 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <div key={course.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={`${course.name} golf course in Mallorca`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-fairway-700 text-xs font-semibold">{course.greenFeeRange}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-lg text-fairway-800 mb-1">{course.name}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                    <MapPin className="w-3.5 h-3.5" />
                    {course.location}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {course.features.slice(0, 3).map((f) => (
                      <span key={f} className="px-2.5 py-0.5 bg-fairway-50 text-fairway-700 text-xs rounded-full">{f}</span>
                    ))}
                  </div>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="text-fairway-600 font-semibold text-sm inline-flex items-center gap-1 hover:text-fairway-700 transition-colors"
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link to="/courses" className="btn-outline">View All Courses</Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="text-center mb-10">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-fairway-800 mb-4">
              Explore Golf in Mallorca
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="group bg-fairway-50 rounded-xl p-6 hover:bg-fairway-100 transition-colors"
              >
                <link.icon className="w-8 h-8 text-fairway-600 mb-4" />
                <h3 className="font-heading font-bold text-lg text-fairway-800 mb-2 group-hover:text-fairway-600 transition-colors">
                  {link.title}
                </h3>
                <p className="text-gray-600 text-sm">{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-sand-50">
        <div className="container-site">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid lg:grid-cols-2">
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <span className="text-fairway-600 font-heading font-semibold text-sm uppercase tracking-wider mb-3">Expert Insight</span>
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-fairway-800 mb-4">
                Sustainable Golf in Mallorca
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Mallorca's golf courses are increasingly committed to sustainable practices, including water recycling, biodiversity conservation, and reduced chemical use. Courses like Alcanada and Son Gual lead the way in eco-friendly golf. When you choose to play on these courses, you support responsible tourism in the Balearic Islands.
              </p>
              <Link to="/blog/sustainable-golf-mallorca" className="text-fairway-600 font-semibold inline-flex items-center gap-1 hover:text-fairway-700 transition-colors">
                Read More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="h-64 lg:h-auto">
              <img
                src="https://images.pexels.com/photos/914682/pexels-photo-914682.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Sustainable golf course with lush green fairways in Mallorca"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
