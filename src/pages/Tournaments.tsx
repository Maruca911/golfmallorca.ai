import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Trophy, Award, Users, Heart } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { events } from '../data/events';

const typeConfig = {
  tournament: { icon: Trophy, bg: 'bg-fairway-50 text-fairway-700', label: 'Tournament' },
  championship: { icon: Award, bg: 'bg-bunker-50 text-bunker-600', label: 'Championship' },
  social: { icon: Users, bg: 'bg-accent-100 text-fairway-800', label: 'Social' },
  charity: { icon: Heart, bg: 'bg-sand-200 text-bunker-600', label: 'Charity' },
};

export default function Tournaments() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Golf Tournaments Mallorca 2026',
    itemListElement: events.map((event, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Event',
        name: event.name,
        startDate: '2026-01-01',
        location: { '@type': 'Place', name: event.location, address: { '@type': 'PostalAddress', addressRegion: 'Mallorca', addressCountry: 'ES' } },
        description: event.description,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      },
    })),
  };

  return (
    <main className="pt-20">
      <SEOHead
        title="Golf Tournaments Mallorca 2026 - Upcoming Events | Golf Mallorca"
        description="Find golf tournaments and events in Mallorca for 2026. Rolex Grand Final, Balearic Championship, Circuito Hexagonal & more. Free matching to events."
        path="/tournaments"
        structuredData={structuredData}
      />

      <section className="relative py-20 md:py-28 bg-fairway-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/274262/pexels-photo-274262.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
        />
        <div className="relative container-site px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-fairway-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Tournaments & Events</span>
          </nav>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">
            Golf Tournaments Mallorca 2026
          </h1>
          <p className="text-fairway-200 text-lg max-w-2xl">
            Join upcoming golf tournaments, championships, and social events across the island. From prestigious Challenge Tour finals to friendly amateur competitions.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <h2 className="font-heading font-bold text-3xl text-fairway-800 mb-4">
            Upcoming Golf Events in Mallorca
          </h2>
          <p className="text-gray-600 text-lg mb-10 max-w-3xl">
            Mallorca hosts a vibrant calendar of golf events throughout the year. From professional Challenge Tour events to amateur circuits and social tournaments, there are opportunities for players and spectators at every level. Many club competitions are open to visiting golfers.
          </p>

          <div className="space-y-6 mb-16">
            {events.map((event) => {
              const config = typeConfig[event.type];
              return (
                <article key={event.name} className="bg-white rounded-xl border border-gray-100 p-6 md:p-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-fairway-50 flex items-center justify-center">
                      <config.icon className="w-8 h-8 text-fairway-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="font-heading font-bold text-xl text-fairway-800">{event.name}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg}`}>
                          {config.label}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{event.dateRange}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{event.location}</span>
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-4">{event.description}</p>
                      <Link
                        to="/signup"
                        className="text-fairway-600 font-semibold text-sm inline-flex items-center gap-1 hover:text-fairway-700 transition-colors"
                      >
                        Register Interest <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="bg-fairway-50 rounded-2xl p-8 md:p-10">
            <h3 className="font-heading font-bold text-xl text-fairway-800 mb-3">
              Rolex Grand Final at Alcanada
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              The highlight of Mallorca's golf calendar is the Rolex Grand Final, the season-ending event of the Challenge Tour held at the stunning Club de Golf Alcanada. This prestigious event brings the top 45 players from the Challenge Tour season to compete for the title against the backdrop of Alcanada's famous lighthouse and Mediterranean sea views. It is a must-watch event for golf enthusiasts visiting the island in late autumn.
            </p>
            <h3 className="font-heading font-bold text-xl text-fairway-800 mb-3 mt-8">
              Son Gual Tournaments and Events
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Son Gual Golf regularly hosts tournaments and social events throughout the year. Their summer tournament is a highlight, combining competitive play with celebrations and festivities at one of Europe's finest golf clubhouses. Check with the club for upcoming dates and how to enter as a visiting player.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Want to Play in a Tournament?"
        subtitle="Tell us your skill level and preferred dates. We will match you with suitable events and competitions."
        buttonText="Match Events"
      />
    </main>
  );
}
