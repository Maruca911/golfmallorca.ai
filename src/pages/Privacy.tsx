import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

export default function Privacy() {
  return (
    <main className="pt-20">
      <SEOHead
        title="Privacy Policy & AI Disclosure | Golf Mallorca"
        description="Privacy policy, data handling practices, and AI content disclosure for Golf Mallorca (golfmallorca.ai). EU AI Act compliant."
        path="/privacy"
      />

      <section className="relative py-20 md:py-28 bg-fairway-800">
        <div className="relative container-site px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-fairway-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Privacy Policy & AI Disclosure</span>
          </nav>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white">
            Privacy Policy & AI Disclosure
          </h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site max-w-3xl prose prose-gray prose-headings:font-heading prose-headings:text-fairway-800 prose-a:text-fairway-600">
          <p className="text-gray-500 text-sm">Last updated: February 2026</p>

          <h2>1. Who We Are</h2>
          <p>
            Golf Mallorca (golfmallorca.ai) is a free golf matching service based in Mallorca, Balearic Islands, Spain. We connect users with vetted golf courses, academies, holiday providers, and event organizers across the island. We are not a golf course, academy, or holiday provider ourselves.
          </p>

          <h2>2. Information We Collect</h2>
          <p>When you use our matching service or subscribe to our newsletter, we may collect:</p>
          <ul>
            <li>Name, email address, and phone number (provided by you in the matching form)</li>
            <li>Golf preferences: interest type, skill level, budget range, location preference, group size, preferred dates, and any additional notes</li>
            <li>Preferred contact method (email or WhatsApp)</li>
            <li>Newsletter subscription email address</li>
            <li>Technical data: browser type, IP address, pages visited (via analytics)</li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <ul>
            <li>To provide personalized golf recommendations based on your submitted preferences</li>
            <li>To communicate your matched options via email or WhatsApp within 24 hours</li>
            <li>To connect you with vetted golf providers who can fulfil your request</li>
            <li>To send newsletter updates if you have subscribed</li>
            <li>To improve our service and website through analytics</li>
          </ul>

          <h2>4. Data Sharing</h2>
          <p>
            We may share your contact information and golf preferences with the specific golf providers we match you with, so they can offer you their services. We do not sell your data to third parties for marketing purposes unrelated to your golf request.
          </p>

          <h2>5. Data Retention</h2>
          <p>
            We retain your matching request data for up to 12 months to facilitate follow-up and improve our service. Newsletter subscriptions remain active until you unsubscribe. You may request deletion of your data at any time by contacting us.
          </p>

          <h2>6. Your Rights (GDPR)</h2>
          <p>Under EU data protection law, you have the right to:</p>
          <ul>
            <li>Access, correct, or delete your personal data</li>
            <li>Object to or restrict processing of your data</li>
            <li>Data portability</li>
            <li>Withdraw consent at any time</li>
            <li>Lodge a complaint with a supervisory authority</li>
          </ul>
          <p>To exercise these rights, contact us at hello@golfmallorca.ai.</p>

          <h2>7. Cookies and Analytics</h2>
          <p>
            We use essential cookies for website functionality and Google Analytics for understanding how visitors use our site. Analytics data is anonymized and aggregated. You can manage cookie preferences through your browser settings.
          </p>

          <h2 id="ai-disclosure">8. AI Content Disclosure</h2>
          <p>
            In compliance with the EU AI Act and in the interest of transparency, we disclose the following:
          </p>
          <ul>
            <li>
              <strong>AI-Generated Content:</strong> Content on this website, including course descriptions, holiday information, FAQ answers, and blog articles, has been created with the assistance of artificial intelligence systems.
            </li>
            <li>
              <strong>Human Oversight:</strong> All AI-generated content is reviewed for accuracy and quality. However, we recommend that users independently verify specific details such as prices, availability, course conditions, and event dates before making booking decisions.
            </li>
            <li>
              <strong>Matching Service:</strong> Our recommendation process combines structured data about golf providers with user preferences. The initial matching may involve automated processing, followed by human review before recommendations are sent.
            </li>
            <li>
              <strong>No AI Decision-Making on Personal Data:</strong> We do not use AI systems to make automated decisions that significantly affect individuals. Our matching suggestions are recommendations, not binding decisions.
            </li>
            <li>
              <strong>Data and AI:</strong> User data submitted through forms is not used to train AI models. It is used solely for the purpose of providing personalized golf recommendations.
            </li>
          </ul>
          <p>
            This disclosure is made in accordance with Articles 50 and 52 of the EU AI Act regarding transparency obligations for AI systems that interact with natural persons and generate content.
          </p>

          <h2>9. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party golf providers, booking platforms, and information sources. We are not responsible for the privacy practices or content of these external sites.
          </p>

          <h2>10. Contact</h2>
          <p>
            For privacy inquiries, data requests, or questions about our AI practices:
          </p>
          <p>
            Email: hello@golfmallorca.ai<br />
            Golf Mallorca, Mallorca, Balearic Islands, Spain
          </p>
        </div>
      </section>
    </main>
  );
}
