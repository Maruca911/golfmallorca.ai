import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, User } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CTABanner from '../components/CTABanner';
import { blogPosts } from '../data/blogPosts';

export default function Blog() {
  return (
    <main className="pt-20">
      <SEOHead
        title="Golf Mallorca Blog - Courses, Holidays, Lessons & Tips | Golf Mallorca"
        description="Expert articles about golf in Mallorca. Course guides, holiday planning tips, beginner lessons advice, tournament previews, and sustainability insights."
        path="/blog"
      />

      <section className="relative py-20 md:py-28 bg-fairway-800">
        <div className="relative container-site px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-fairway-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Blog</span>
          </nav>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">
            Golf Mallorca Blog
          </h1>
          <p className="text-fairway-200 text-lg max-w-2xl">
            Expert guides, tips, and insights for golfers visiting Mallorca. Course reviews, holiday planning, beginner advice, and more.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          {blogPosts.length > 0 && (
            <Link to={`/blog/${blogPosts[0].slug}`} className="group block mb-12">
              <div className="grid md:grid-cols-2 gap-8 bg-sand-50 rounded-2xl overflow-hidden">
                <div className="h-64 md:h-auto overflow-hidden">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {blogPosts[0].tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-0.5 bg-fairway-50 text-fairway-700 text-xs rounded-full capitalize">{tag}</span>
                    ))}
                  </div>
                  <h2 className="font-heading font-bold text-2xl md:text-3xl text-fairway-800 mb-3 group-hover:text-fairway-600 transition-colors">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">{blogPosts[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{blogPosts[0].author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{blogPosts[0].publishedAt}</span>
                  </div>
                  <span className="text-fairway-600 font-semibold inline-flex items-center gap-1">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
                <article className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {post.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-fairway-50 text-fairway-700 text-xs rounded-full capitalize">{tag}</span>
                      ))}
                    </div>
                    <h3 className="font-heading font-bold text-lg text-fairway-800 mb-2 group-hover:text-fairway-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.publishedAt}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
