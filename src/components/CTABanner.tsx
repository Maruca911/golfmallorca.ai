import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonTo?: string;
  variant?: 'green' | 'earthy';
}

export default function CTABanner({
  title = 'Ready to Find Your Perfect Golf Experience?',
  subtitle = 'Submit your preferences and receive 3 personalized options within 24 hours. Completely free.',
  buttonText = 'Get Matched Free',
  buttonTo = '/signup',
  variant = 'green',
}: CTABannerProps) {
  const bg = variant === 'green'
    ? 'bg-gradient-to-r from-fairway-600 to-fairway-700'
    : 'bg-gradient-to-r from-bunker-500 to-bunker-600';

  return (
    <section className={`${bg} py-16 md:py-20`}>
      <div className="container-site px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-white mb-4">
          {title}
        </h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
          {subtitle}
        </p>
        <Link to={buttonTo} className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">
          {buttonText}
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
