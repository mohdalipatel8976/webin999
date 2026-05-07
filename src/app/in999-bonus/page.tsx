import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'In999 Bonus 2026 – Sign Up Bonus, Welcome Bonus, Referral Bonus, Free Bonus & Rewards',
    description: 'Complete In999 bonus guide 2026. In999 signup bonus, In999 welcome bonus, In999 first deposit bonus, In999 referral bonus, In999 free bonus, In999 rewards, In999 daily bonus. Claim all In999 bonuses with invite code 117163839580.',
    keywords: [
        'in999 bonus', 'in999 signup bonus', 'in999 welcome bonus', 'in999 first deposit bonus',
        'in999 free bonus', 'in999 referral bonus', 'in999 rewards', 'in999 daily bonus',
        'in999 sign up bonus', 'in999 new user bonus', 'in999 recharge bonus',
        'in999 deposit bonus', 'in999 refer and earn', 'in999 referral code',
        'in999 invite code', 'in999 promo code', 'in999 daily check-in',
        'in999 daily gift', 'in999 attendance bonus', 'in999 bonus code',
        'in999', 'in999 login', 'in999 download', 'in999 register'
    ],
    alternates: { canonical: '/in999-bonus/' },
    openGraph: {
        title: 'In999 Bonus 2026 – All Bonuses & Rewards Guide',
        description: 'Complete In999 bonus catalog. Sign up bonus, welcome bonus, referral bonus, daily bonus, free bonus. Code: 117163839580',
        type: 'article', locale: 'en_US', siteName: 'In999',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'In999 Bonus – All Bonuses & Rewards 2026',
        description: 'In999 signup bonus, welcome bonus, referral bonus, free bonus. Complete bonus guide with code 117163839580.',
    },
};

export default function BonusPage() {
    const faqSchema = {
        "@context": "https://schema.org", "@type": "FAQPage",
        "mainEntity": [
            { "@type": "Question", "name": "What is In999 sign up bonus?", "acceptedAnswer": { "@type": "Answer", "text": "In999 sign up bonus is a welcome reward for new users who register with invite code 117163839580. The In999 signup bonus includes free credits and first deposit rewards." } },
            { "@type": "Question", "name": "What is In999 welcome bonus?", "acceptedAnswer": { "@type": "Answer", "text": "In999 welcome bonus is the initial reward package given when you complete In999 registration with a valid invite code. It includes sign up credits and first recharge bonus." } },
            { "@type": "Question", "name": "What is In999 referral bonus?", "acceptedAnswer": { "@type": "Answer", "text": "In999 referral bonus rewards you for inviting friends. Share your In999 referral code and earn up to 5% commission when they register and play." } },
            { "@type": "Question", "name": "What is In999 first deposit bonus?", "acceptedAnswer": { "@type": "Answer", "text": "In999 first deposit bonus gives 2-5% extra credits on your initial recharge. Use invite code 117163839580 for maximum In999 deposit bonus via UPI." } },
            { "@type": "Question", "name": "What is In999 free bonus?", "acceptedAnswer": { "@type": "Answer", "text": "In999 free bonus includes daily check-in rewards (no deposit needed), attendance bonus, and signup credits. Login daily to claim In999 free bonus." } },
            { "@type": "Question", "name": "How to get In999 daily bonus?", "acceptedAnswer": { "@type": "Answer", "text": "Login to In999 app daily, go to Bonus section, claim In999 daily check-in gift. Consecutive days increase your daily bonus amount." } },
            { "@type": "Question", "name": "What is In999 invite code?", "acceptedAnswer": { "@type": "Answer", "text": "The official In999 invite code is 117163839580. Enter this during registration to unlock all In999 bonuses and rewards." } }
        ]
    };
    const breadcrumbSchema = {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "In999", "item": "https://webin999.app/" },
            { "@type": "ListItem", "position": 2, "name": "In999 Bonus", "item": "https://webin999.app/in999-bonus/" }
        ]
    };

    return (
        <article className="prose prose-blue max-w-none">
            <nav className="mb-6 text-sm">
                <ol className="flex space-x-2 text-gray-700">
                    <li><Link href="/" className="hover:text-blue-700 transition">In999</Link></li>
                    <li>/</li>
                    <li className="text-gray-900 font-medium">In999 Bonus</li>
                </ol>
            </nav>

            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 border-b pb-4">
                In999 Bonus 2026 – Sign Up Bonus, Welcome Bonus, Referral Bonus, Free Bonus &amp; All Rewards
            </h1>

            <p className="text-lg text-gray-700 mb-6">
                Complete guide to every <strong>In999 bonus</strong> available in 2026. Learn how to claim <strong>In999 signup bonus</strong>, <strong>In999 welcome bonus</strong>, <strong>In999 first deposit bonus</strong>, <strong>In999 referral bonus</strong>, <strong>In999 free bonus</strong>, <strong>In999 daily bonus</strong>, and all <strong>In999 rewards</strong>. Use invite code <strong>117163839580</strong> to unlock maximum bonuses on <a href="https://www.in999tt.com/#/register?invitationCode=117163839580" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline font-semibold">In999 register</a>.
            </p>

            {/* Quick CTA */}
            <div className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white p-6 rounded-xl mb-10 shadow-lg">
                <h2 className="text-2xl font-bold text-white mb-3 border-0">🎁 Claim All In999 Bonuses Now</h2>
                <p className="text-yellow-100 mb-4">Register with code <strong>117163839580</strong> to unlock <strong>In999 welcome bonus</strong>, <strong>In999 signup bonus</strong>, and <strong>In999 first deposit bonus</strong>!</p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <a href="https://www.in999tt.com/#/register?invitationCode=117163839580" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center bg-white text-orange-800 font-bold py-3 px-6 rounded-lg hover:bg-orange-50 transition no-underline">In999 Register &amp; Claim Bonus</a>
                    <Link href="/in999-login" className="inline-flex justify-center items-center bg-orange-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-800 transition no-underline border border-orange-300">Already Registered? Login</Link>
                </div>
            </div>

            {/* Bonus Catalog */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">All In999 Bonuses – Complete Catalog</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-green-50 p-5 rounded-xl border border-green-200">
                        <h3 className="text-lg font-bold text-green-800 mb-3 mt-0">🎉 In999 Sign Up Bonus / Welcome Bonus</h3>
                        <p className="text-sm text-gray-700 mb-2"><strong>In999 signup bonus</strong> and <strong>In999 welcome bonus</strong> reward new users on first registration.</p>
                        <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1 mb-3">
                            <li>Free credits on <strong>In999 sign up</strong></li>
                            <li>Requires invite code: <strong>117163839580</strong></li>
                            <li>Available immediately after <strong>In999 register</strong></li>
                            <li>One-time bonus per account</li>
                        </ul>
                        <p className="text-xs text-green-700 font-bold mb-0">How to claim: Register → Enter code 117163839580 → Bonus auto-credited</p>
                    </div>

                    <div className="bg-blue-50 p-5 rounded-xl border border-blue-200">
                        <h3 className="text-lg font-bold text-blue-800 mb-3 mt-0">💰 In999 First Deposit Bonus</h3>
                        <p className="text-sm text-gray-700 mb-2"><strong>In999 first deposit bonus</strong> gives extra credits on your initial recharge.</p>
                        <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1 mb-3">
                            <li>2-5% extra on first deposit via UPI</li>
                            <li><strong>In999 minimum deposit</strong>: ₹100</li>
                            <li>Applies to UPI, Paytm, PhonePe, GPay</li>
                            <li>Bonus credited instantly after payment</li>
                        </ul>
                        <p className="text-xs text-blue-700 font-bold mb-0">How to claim: Login → Deposit → Get bonus automatically</p>
                    </div>

                    <div className="bg-purple-50 p-5 rounded-xl border border-purple-200">
                        <h3 className="text-lg font-bold text-purple-800 mb-3 mt-0">🔗 In999 Referral Bonus</h3>
                        <p className="text-sm text-gray-700 mb-2"><strong>In999 referral bonus</strong> pays you for inviting friends via your <strong>In999 referral code</strong>.</p>
                        <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1 mb-3">
                            <li>Up to 5% commission on referrals</li>
                            <li>Earn daily from friends&#39; activity</li>
                            <li>Multi-level <strong>In999 refer and earn</strong> program</li>
                            <li>No limit on number of referrals</li>
                        </ul>
                        <p className="text-xs text-purple-700 font-bold mb-0">How to claim: Login → Share → Invite → Friends register → You earn</p>
                    </div>

                    <div className="bg-orange-50 p-5 rounded-xl border border-orange-200">
                        <h3 className="text-lg font-bold text-orange-800 mb-3 mt-0">📅 In999 Daily Bonus / Attendance Bonus</h3>
                        <p className="text-sm text-gray-700 mb-2"><strong>In999 daily bonus</strong> and <strong>In999 attendance bonus</strong> reward consistent players.</p>
                        <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1 mb-3">
                            <li>Free <strong>In999 daily check-in gift</strong> every day</li>
                            <li>Consecutive days = bigger rewards</li>
                            <li>No deposit required for <strong>In999 free bonus</strong></li>
                            <li>Attendance bonus increases weekly</li>
                        </ul>
                        <p className="text-xs text-orange-700 font-bold mb-0">How to claim: Login daily → Go to Bonus section → Tap Check-in</p>
                    </div>
                </div>
            </section>

            {/* Attendance Bonus Visual */}
            <section className="mb-12 bg-yellow-50 p-6 rounded-2xl border border-yellow-200">
                <h2 className="text-xl font-bold text-yellow-900 mb-3">📅 In999 Attendance Bonus – Visual Guide</h2>
                <p className="text-sm text-gray-700 mb-4">The <strong>In999 attendance bonus</strong> rewards daily login streaks with increasing rewards.</p>
                <div className="rounded-xl overflow-hidden border-2 border-white shadow-lg bg-white">
                    <img src="/assets/attendance_bonus.png" alt="In999 Attendance Bonus Rewards Guide" className="w-full h-auto" />
                </div>
            </section>

            {/* In999 Free Bonus */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">In999 Free Bonus – No Deposit Required</h2>
                <p className="mb-4 text-gray-700">Looking for <strong>In999 free bonus</strong>? These <strong>In999 rewards</strong> require NO deposit:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm text-center">
                        <p className="text-3xl mb-2">🎁</p>
                        <h3 className="text-sm font-bold text-gray-800 mb-1 mt-0">Sign Up Credits</h3>
                        <p className="text-xs text-gray-600 mb-0">Free credits on <strong>In999 register</strong> with code 117163839580</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border shadow-sm text-center">
                        <p className="text-3xl mb-2">📅</p>
                        <h3 className="text-sm font-bold text-gray-800 mb-1 mt-0">Daily Check-in</h3>
                        <p className="text-xs text-gray-600 mb-0"><strong>In999 daily bonus</strong> just for logging in daily</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border shadow-sm text-center">
                        <p className="text-3xl mb-2">🔗</p>
                        <h3 className="text-sm font-bold text-gray-800 mb-1 mt-0">Referral Earnings</h3>
                        <p className="text-xs text-gray-600 mb-0">Earn from friends without personal deposit</p>
                    </div>
                </div>
            </section>

            {/* How to Maximize Bonus */}
            <section className="mb-12 bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">💡 How to Maximize In999 Bonus – Expert Tips</h2>
                <ol className="list-decimal pl-5 space-y-2 text-gray-700 text-sm mb-4">
                    <li><strong>Use invite code 117163839580</strong> during registration for <strong>In999 welcome bonus</strong></li>
                    <li><strong>Login daily without missing a day</strong> for maximum <strong>In999 attendance bonus</strong></li>
                    <li><strong>Recharge via UPI on first day</strong> to claim <strong>In999 first deposit bonus</strong></li>
                    <li><strong>Share your referral code</strong> with friends for ongoing <strong>In999 referral bonus</strong></li>
                    <li><strong>Check bonus section daily</strong> – special promotions appear at random</li>
                    <li><strong>Complete KYC early</strong> – some bonuses require verified accounts</li>
                    <li><strong>Read bonus terms</strong> – wagering requirements may apply before withdrawal</li>
                </ol>
                <a href="https://www.in999tt.com/#/register?invitationCode=117163839580" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center bg-green-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-800 transition no-underline">
                    Register &amp; Claim All Bonuses →
                </a>
            </section>

            {/* FAQ */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">In999 Bonus FAQ</h2>
                <div className="space-y-4">
                    <details className="group bg-green-50 border border-green-200 rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-green-100 transition">🎁 What is In999 sign up bonus?</summary><div className="px-4 pb-4 text-gray-600 border-t border-green-200 pt-4 text-sm"><strong>In999 signup bonus</strong> gives free credits when you <strong>In999 register</strong> with code <strong>117163839580</strong>. One-time <strong>In999 welcome bonus</strong> for new users only.</div></details>
                    <details className="group bg-green-50 border border-green-200 rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-green-100 transition">💰 What is In999 first deposit bonus?</summary><div className="px-4 pb-4 text-gray-600 border-t border-green-200 pt-4 text-sm"><strong>In999 first deposit bonus</strong> adds 2-5% extra on initial recharge via UPI. Min deposit ₹100. <strong>In999 recharge bonus</strong> credited instantly.</div></details>
                    <details className="group bg-green-50 border border-green-200 rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-green-100 transition">🔗 What is In999 referral bonus?</summary><div className="px-4 pb-4 text-gray-600 border-t border-green-200 pt-4 text-sm"><strong>In999 referral bonus</strong> pays up to 5% commission when friends join via your <strong>In999 referral code</strong>. <strong>In999 refer and earn</strong> daily.</div></details>
                    <details className="group bg-green-50 border border-green-200 rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-green-100 transition">📅 How to get In999 daily bonus?</summary><div className="px-4 pb-4 text-gray-600 border-t border-green-200 pt-4 text-sm"><strong>In999 login</strong> daily → Bonus section → Tap check-in. <strong>In999 daily bonus</strong> increases with consecutive days. No deposit required for <strong>In999 free bonus</strong>.</div></details>
                    <details className="group bg-green-50 border border-green-200 rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-green-100 transition">🎯 What is In999 invite code?</summary><div className="px-4 pb-4 text-gray-600 border-t border-green-200 pt-4 text-sm"><strong>In999 invite code</strong> is <strong>117163839580</strong>. Enter during <strong>In999 register</strong> to unlock all bonuses and <strong>In999 rewards</strong>.</div></details>
                    <details className="group bg-white border rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">⚠️ Can I withdraw In999 bonus directly?</summary><div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">Some <strong>In999 bonus</strong> funds have wagering requirements before withdrawal. Check bonus terms in the <strong>In999 app</strong>. Real deposits can be withdrawn anytime.</div></details>
                </div>
            </section>

            {/* Internal Links */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Explore More In999 Guides</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link href="/in999-login" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group"><h3 className="text-lg font-bold text-blue-800 group-hover:text-blue-700 mb-1 mt-0">🔐 In999 Login Guide</h3><p className="text-sm text-gray-600 mb-0"><strong>In999 login</strong> to claim your bonuses.</p></Link>
                    <Link href="/in999-download" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group"><h3 className="text-lg font-bold text-green-800 group-hover:text-green-600 mb-1 mt-0">📥 In999 Download APK</h3><p className="text-sm text-gray-600 mb-0"><strong>In999 download</strong> the app first.</p></Link>
                    <Link href="/in999-review" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group"><h3 className="text-lg font-bold text-orange-800 group-hover:text-orange-600 mb-1 mt-0">✅ In999 Review</h3><p className="text-sm text-gray-600 mb-0">Is <strong>In999 legit</strong>? Read our review.</p></Link>
                    <Link href="/in999-customer-support" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group"><h3 className="text-lg font-bold text-purple-800 group-hover:text-purple-600 mb-1 mt-0">📞 In999 Support</h3><p className="text-sm text-gray-600 mb-0"><strong>In999 support</strong> for bonus issues.</p></Link>
                </div>
            </section>

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        </article>
    );
}
