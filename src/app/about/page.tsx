import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'About In999 – Official In999 Guide, Disclaimer & Contact India 2026',
    description: 'About In999 official guide. In999 customer support, In999 contact, In999 disclaimer, In999 transparency. Independent In999 guide for India 2026. In999 invite code 117163839580.',
    keywords: [
        'about in999', 'in999 about', 'in999 guide', 'in999 official guide',
        'in999 customer support', 'in999 contact', 'in999 disclaimer',
        'in999 real or fake', 'is in999 safe', 'in999 transparency',
        'in999 india', 'in999', 'in999 help',
    ],
    alternates: { canonical: '/about/' },
    openGraph: {
        title: 'About In999 – Official Guide, Disclaimer & Contact India 2026',
        description: 'About the official In999 guide for India. In999 customer support, contact info, disclaimer, transparency.',
        type: 'article',
        locale: 'en_US',
        siteName: 'In999',
    },
    twitter: {
        card: 'summary',
        title: 'About In999 – Official Guide India 2026',
        description: 'About In999 guide. Customer support, contact, disclaimer for India.',
    },
};

export default function AboutPage() {
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://webin999.app/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "About",
                "item": "https://webin999.app/about/"
            }
        ]
    };

    return (
        <article className="prose prose-blue max-w-none">
            <nav className="mb-6 text-sm">
                <ol className="flex space-x-2 text-gray-700">
                    <li>
                        <Link href="/" className="hover:text-blue-700 transition">In999</Link>
                    </li>
                    <li>/</li>
                    <li className="text-gray-900 font-medium">About</li>
                </ol>
            </nav>

            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 border-b pb-4">
                About In999 – Official In999 Guide &amp; Disclaimer India 2026
            </h1>

            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Informational Purpose Disclaimer</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Welcome to the In999 Official Guide. If you are looking for <strong>in999 game info</strong> and clear instructions on the <strong>in999 rules</strong>, you&apos;ve found the right place. Please be advised that this website is created <strong>strictly for informational and educational purposes only</strong>. We do not host, develop, or directly distribute the core application software. Our primary goal is to provide Indian users with accurate, detailed, and up-to-date instructions around the common questions: <strong>is in999 safe?</strong> and <strong>is in999 legal in India?</strong>
                </p>
                <p className="text-gray-700 leading-relaxed bg-yellow-50 p-4 border-l-4 border-yellow-500 rounded">
                    Nothing on this site should be construed as legal advice or an endorsement to participate in activities restricted by your local state laws.
                </p>
            </section>

            <section className="mb-10 block bg-gray-50 p-6 rounded-lg border border-gray-300">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">India-Focused Commitment</h2>
                <p className="text-gray-700 leading-relaxed">
                    The ecosystem of digital platforms is rapidly growing across India. We specifically focus on the Indian demographic to ensure our guides address local nuances, from optimal network settings for rural areas to understanding the integration of local payment methods (such as UPI/₹ transactions) where applicable. We are committed to fostering a safe digital environment for all Indian users exploring the In999 application.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Transparency Section</h2>
                <p className="text-gray-700 leading-relaxed">
                    We believe in complete transparency. We might utilize affiliate links or partner offers on this domain to sustain our server and hosting costs. However, our editorial content, structured guides, and user reviews remain completely independent. We extensively test the APK files and login portals we discuss to ensure our community avoids phishing scams or unauthorized clones.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">In999 Customer Support</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Are you searching for direct <strong>in999 customer support</strong> or do you have questions about our review process? Did you spot an error in our download guide, or perhaps you wish to report a broken link? Reach out to our dedicated editorial team.
                </p>
                <div className="bg-blue-50 text-blue-900 p-4 rounded inline-block font-semibold border border-blue-200">
                    Email: contact@webin999.app
                </div>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission and Vision</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Our mission is to empower players in India with the most comprehensive, reliable, and trustworthy information regarding color prediction games. As the digital casino landscape expands, the need for objective and unbiased guides becomes paramount. We strive to be the ultimate beacon for users seeking clarity on platform mechanics, safety protocols, and effective strategies.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Our vision encompasses a safer online gaming ecosystem where every user feels confident in their decisions. We meticulously evaluate the platforms we cover, identifying potential risks and highlighting secure practices. By demystifying the complexities of digital gaming, we aim to foster an educated community of players who prioritize responsible entertainment above all else. Whether you are a novice exploring your first color prediction application or an experienced player refining your approach, our resources are tailored to support your journey.
                </p>
            </section>

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
        </article>
    );
}
