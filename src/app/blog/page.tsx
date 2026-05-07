import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog - Make Money Online, App Reviews & Tips',
  description: 'Read our latest blogs on how to make money online in India, app reviews, referral strategies, and color prediction tips.',
  alternates: { canonical: '/blog/' },
};

export default function BlogIndex() {
  const blogs = [
    {
      title: 'In999 Ultimate Guide: Login, Download, Withdrawal, Bonus & Review',
      excerpt: 'The ultimate guide to In999. Learn how to fix In999 login problems, download the latest APK, register for bonuses, withdraw funds, and avoid scams.',
      slug: 'in999-ultimate-guide',
      date: 'April 05, 2026'
    },
    {
      title: 'IN999 vs. 91 Club vs. Daman Games: The Ultimate Comparison for Indian Players',
      excerpt: 'In999 vs 91 Club? Read our comprehensive Daman Games review and discover the best color prediction games in India. Find strategies, win go k3 5d lottery tips...',
      slug: 'in999-vs-91-club-vs-daman-games',
      date: 'March 16, 2026'
    },
    {
      title: 'Is IN999 Safe? An Honest Review of Color Prediction Games in India',
      excerpt: 'Is IN999 safe or a scam? Read our honest review on color prediction games in India. Learn the red flags, withdrawal problem solutions, and how to verify legitimacy...',
      slug: 'is-in999-safe-honest-review-scam-prevention',
      date: 'March 16, 2026'
    },
    {
      title: 'Win Go 1 Minute Trick & Pattern Hack (100% Working Strategy 2026)',
      excerpt: 'Looking for a Win Go 1 minute trick? Master color prediction patterns, number hacks, and algorithms to increase your winning chances on IN999...',
      slug: 'win-go-1-minute-trick-and-pattern-hack-2026',
      date: 'March 14, 2026'
    },
    {
      title: 'Top 10 Ways to Make Money Online in India (2026)',
      excerpt: 'Discover the most effective and legitimate ways to earn money from home in India without any major investment...',
      slug: 'top-10-ways-to-make-money-online-in-india-2026',
      date: 'March 14, 2026'
    },
    {
      title: 'Best Color Prediction Tricks and Strategies',
      excerpt: 'Master the art of color prediction games. Learn probability, patterns, and risk management to increase your winning chances...',
      slug: 'best-color-prediction-tricks-and-strategies',
      date: 'March 10, 2026'
    },
    {
      title: 'How Referral Programs Can Generate Passive Income',
      excerpt: 'Referral marketing is booming. Learn how you can maximize platforms like IN999 to build a steady stream of passive income...',
      slug: 'referral-programs-passive-income',
      date: 'March 05, 2026'
    }
  ];

  return (
    <article className="max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
        Our Latest Blogs
      </h1>
      <p className="text-lg text-gray-700 mb-10">
        Stay updated with the latest strategies, money-making tips, and gaming app reviews in India.
      </p>

      <div className="grid gap-8">
        {blogs.map((blog) => (
          <div key={blog.slug} className="bg-white p-6 rounded-xl shadow-sm border border-gray-300 hover:shadow-md transition">
            <p className="text-sm text-gray-700 mb-2">{blog.date}</p>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              <Link href={`/blog/${blog.slug}`} className="hover:text-blue-700 transition">
                {blog.title}
              </Link>
            </h2>
            <p className="text-gray-600 mb-4">{blog.excerpt}</p>
            <Link 
              href={`/blog/${blog.slug}`} 
              className="inline-block text-blue-700 font-semibold hover:underline"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </article>
  );
}
