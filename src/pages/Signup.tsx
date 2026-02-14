import { Link } from 'react-router-dom';
import { Shield, Clock, Award, CheckCircle } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import MatchingForm from '../components/MatchingForm';

const benefits = [
  { icon: Shield, text: 'Vetted providers across Mallorca' },
  { icon: Clock, text: '3 options within 24 hours' },
  { icon: Award, text: 'Completely free, no obligation' },
  { icon: CheckCircle, text: 'Expert-curated matches' },
];

export default function Signup() {
  return (
    <main className="pt-20">
      <SEOHead
        title="Get Matched Free - Golf Courses, Holidays & Lessons in Mallorca | Golf Mallorca"
        description="Submit your golf preferences and receive 3 personalized recommendations within 24 hours. Free matching service for courses, lessons, holidays, and tournaments in Mallorca."
        path="/signup"
      />

      <section className="section-padding bg-sand-50 min-h-screen">
        <div className="container-site">
          <nav className="text-sm text-gray-500 mb-8">
            <Link to="/" className="hover:text-fairway-600 transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">Get Matched</span>
          </nav>

          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-fairway-800 mb-4">
                Get Matched to the Best Golf in Mallorca
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Tell us what you are looking for and our experts will curate 3 personalized options just for you. Whether it is a championship course, beginner lessons, a luxury holiday, or a tournament entry, we cover all of Mallorca.
              </p>

              <div className="space-y-4 mb-8">
                {benefits.map((b) => (
                  <div key={b.text} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-fairway-50 flex items-center justify-center flex-shrink-0">
                      <b.icon className="w-5 h-5 text-fairway-600" />
                    </div>
                    <span className="text-gray-700 font-medium">{b.text}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  "We submitted our preferences on a Monday evening and had three excellent course recommendations by Tuesday morning. Ended up playing Son Gual and Alcanada, both were incredible. The service saved us hours of research."
                </p>
                <p className="text-fairway-700 font-semibold text-sm mt-3">-- Recent visitor from Germany</p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <MatchingForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
