import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, User, ArrowLeft, ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { blogPosts } from '../data/blogPosts';

function renderMarkdown(content: string) {
  const blocks = content.split('\n\n');
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={i} className="font-heading font-bold text-2xl text-fairway-800 mt-10 mb-4">
          {trimmed.replace('## ', '')}
        </h2>
      );
    }

    if (trimmed.startsWith('| ')) {
      const rows = trimmed.split('\n').filter((r) => !r.match(/^\|[\s-|]+$/));
      if (rows.length < 2) return <p key={i} className="text-gray-600 leading-relaxed mb-4">{trimmed}</p>;
      const headers = rows[0].split('|').filter(Boolean).map((h) => h.trim());
      const dataRows = rows.slice(1).map((r) => r.split('|').filter(Boolean).map((c) => c.trim()));
      return (
        <div key={i} className="overflow-x-auto rounded-xl border border-gray-200 my-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-fairway-50">
                {headers.map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-heading font-semibold text-fairway-800">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataRows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 text-gray-600">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (trimmed.match(/^\d+\.\s/)) {
      const items = trimmed.split('\n').filter(Boolean);
      return (
        <ol key={i} className="list-decimal list-inside space-y-2 mb-6 text-gray-600 leading-relaxed">
          {items.map((item, li) => (
            <li key={li}>{item.replace(/^\d+\.\s\*\*/, '').replace(/\*\*/g, '')}</li>
          ))}
        </ol>
      );
    }

    if (trimmed.startsWith('**') && trimmed.includes(':**')) {
      return (
        <p key={i} className="text-gray-600 leading-relaxed mb-4">
          <span className="font-semibold text-fairway-800">{trimmed.split(':**')[0].replace(/\*\*/g, '')}:</span>
          {trimmed.split(':**').slice(1).join(':**').replace(/\*\*/g, '')}
        </p>
      );
    }

    const processed = trimmed
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-fairway-800">$1</strong>')
      .replace(/\u2014/g, ' \u2014 ');

    return (
      <p key={i} className="text-gray-600 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: processed }} />
    );
  });
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    author: { '@type': 'Organization', name: post.author },
    datePublished: post.publishedAt,
    image: post.image,
    publisher: { '@type': 'Organization', name: 'Golf Mallorca', url: 'https://golfmallorca.ai' },
    mainEntityOfPage: `https://golfmallorca.ai/blog/${post.slug}`,
  };

  return (
    <main className="pt-20">
      <SEOHead
        title={`${post.title} | Golf Mallorca`}
        description={post.metaDescription}
        path={`/blog/${post.slug}`}
        structuredData={structuredData}
      />

      <section className="relative py-20 md:py-28 bg-fairway-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${post.image})` }}
        />
        <div className="relative container-site px-4 sm:px-6 lg:px-8 max-w-3xl">
          <nav className="text-sm text-fairway-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-white truncate">{post.title}</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-0.5 bg-white/20 text-white text-xs rounded-full capitalize">{tag}</span>
            ))}
          </div>
          <h1 className="font-heading font-extrabold text-3xl md:text-4xl lg:text-5xl text-white mb-6">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-fairway-200">
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{post.publishedAt}</span>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site max-w-3xl">
          <div className="mb-8 rounded-2xl overflow-hidden shadow-md">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 md:h-80 object-cover"
            />
          </div>

          <article className="mb-16">
            {renderMarkdown(post.content)}
          </article>

          <div className="bg-fairway-50 rounded-2xl p-6 md:p-8 mb-12">
            <h3 className="font-heading font-bold text-lg text-fairway-800 mb-2">About the Author</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{post.authorBio}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between border-t border-gray-100 pt-8">
            {prevPost ? (
              <Link to={`/blog/${prevPost.slug}`} className="flex items-center gap-2 text-fairway-600 hover:text-fairway-700 transition-colors font-medium">
                <ArrowLeft className="w-4 h-4" />
                <span className="line-clamp-1">{prevPost.title}</span>
              </Link>
            ) : <div />}
            {nextPost && (
              <Link to={`/blog/${nextPost.slug}`} className="flex items-center gap-2 text-fairway-600 hover:text-fairway-700 transition-colors font-medium text-right">
                <span className="line-clamp-1">{nextPost.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
