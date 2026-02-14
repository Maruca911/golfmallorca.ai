import { useParams, Link, Navigate } from 'react-router-dom';
import { MapPin, ArrowRight, ArrowLeft, Flag, Ruler, Calendar, User, Compass, Star } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { courses } from '../data/courses';

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const course = courses.find((c) => c.slug === slug);

  if (!course) return <Navigate to="/courses" replace />;

  const relatedCourses = courses
    .filter((c) => c.region === course.region && c.slug !== course.slug)
    .slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: course.name,
    description: course.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: course.location,
      addressRegion: 'Mallorca, Balearic Islands',
      addressCountry: 'ES',
    },
    image: course.image,
    url: `https://golfmallorca.ai/courses/${course.slug}`,
    priceRange: course.greenFeeRange,
    amenityFeature: course.features.map((f) => ({
      '@type': 'LocationFeatureSpecification',
      name: f,
    })),
  };

  const stats = [
    { icon: Flag, label: 'Holes', value: course.holes.toString() },
    { icon: Compass, label: 'Par', value: course.par.toString() },
    { icon: Ruler, label: 'Green Fees', value: course.greenFeeRange },
    { icon: User, label: 'Designer', value: course.designer },
    { icon: Calendar, label: 'Established', value: course.yearEstablished },
    { icon: MapPin, label: 'Location', value: course.location },
  ];

  return (
    <main className="pt-20">
      <SEOHead
        title={`${course.name} Mallorca - Course Guide & Green Fees | Golf Mallorca`}
        description={`${course.name} in ${course.location}, Mallorca. ${course.holes} holes, par ${course.par}. Green fees ${course.greenFeeRange}. ${course.description}`}
        path={`/courses/${course.slug}`}
        structuredData={structuredData}
      />

      <section className="relative py-20 md:py-28 bg-fairway-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${course.image})` }}
        />
        <div className="relative container-site px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-fairway-300 mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/courses" className="hover:text-white transition-colors">Courses</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{course.name}</span>
          </nav>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            {course.name} Mallorca
          </h1>
          <div className="flex items-center gap-2 text-fairway-200 text-lg mb-6">
            <MapPin className="w-5 h-5" />
            {course.location}, Mallorca
          </div>
          <div className="flex flex-wrap gap-2">
            {course.features.map((f) => (
              <span key={f} className="px-3 py-1 bg-white/15 backdrop-blur-sm text-white text-sm rounded-full">{f}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
                <div className="w-10 h-10 rounded-lg bg-fairway-50 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-5 h-5 text-fairway-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</p>
                  <p className="font-heading font-bold text-fairway-800">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden shadow-md mb-8">
                <img
                  src={course.image}
                  alt={`${course.name} golf course in ${course.location}, Mallorca`}
                  className="w-full h-64 md:h-80 object-cover"
                  width={800}
                  height={400}
                />
              </div>

              <h2 className="font-heading font-bold text-2xl text-fairway-800 mb-4">
                About {course.name}
              </h2>
              <div className="text-gray-600 leading-relaxed space-y-4 mb-10">
                {course.highlights.split('. ').reduce((acc: string[], sentence, i, arr) => {
                  const chunkSize = Math.ceil(arr.length / 3);
                  const chunkIndex = Math.floor(i / chunkSize);
                  if (!acc[chunkIndex]) acc[chunkIndex] = '';
                  acc[chunkIndex] += sentence + (i < arr.length - 1 ? '. ' : '');
                  return acc;
                }, []).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="bg-fairway-50 rounded-2xl p-6 md:p-8 mb-10">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-fairway-600" />
                  <h3 className="font-heading font-bold text-lg text-fairway-800">Who Is This Course For?</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{course.whoIsItFor}</p>
              </div>

              {course.nearbyAttractions.length > 0 && (
                <div className="mb-10">
                  <h3 className="font-heading font-bold text-xl text-fairway-800 mb-4">Nearby Attractions</h3>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {course.nearbyAttractions.map((attraction) => (
                      <div key={attraction} className="flex items-center gap-2 bg-sand-50 rounded-lg p-3">
                        <MapPin className="w-4 h-4 text-bunker-400 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{attraction}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-heading font-bold text-lg text-fairway-800 mb-2">Get Matched for This Course</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Tell us your dates and preferences. We will arrange tee times, transfers, and any extras you need.
                  </p>
                  <Link to="/signup" className="btn-primary w-full text-center">
                    Get Matched Free <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>

                <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100">
                  <iframe
                    title={`${course.name} location map`}
                    src={`https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d50000!2d2.85!3d39.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s${encodeURIComponent(course.name + ' Mallorca')}!5e0!3m2!1sen!2ses`}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <Link
                  to="/courses"
                  className="flex items-center gap-2 text-fairway-600 font-semibold hover:text-fairway-700 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to All Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedCourses.length > 0 && (
        <section className="section-padding bg-sand-50">
          <div className="container-site">
            <h2 className="font-heading font-bold text-2xl text-fairway-800 mb-6">
              More Courses in the {course.location} Area
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCourses.map((rc) => (
                <Link
                  key={rc.slug}
                  to={`/courses/${rc.slug}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={rc.image}
                      alt={`${rc.name} golf course in Mallorca`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-fairway-600/90 px-3 py-1 rounded-full">
                      <span className="text-white text-xs font-semibold">{rc.greenFeeRange}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-fairway-800 mb-1">{rc.name}</h3>
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      {rc.location}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        title={`Book ${course.name}`}
        subtitle="Submit your preferences and we will arrange the perfect golf day for you, including tee times and any extras."
        buttonText="Get Matched Free"
      />
    </main>
  );
}
