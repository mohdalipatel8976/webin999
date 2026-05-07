import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'In999 Customer Support 2026 – Contact Support, Help & Support Channels',
    description: 'In999 customer support guide 2026. In999 support contact methods, In999 customer care number, In999 helpline. Get help for In999 login not working, In999 app not working, In999 account blocked, In999 payment pending, In999 verification failed.',
    keywords: [
        'in999 customer support', 'in999 support contact', 'in999 customer care',
        'in999 customer care number', 'in999 helpline number', 'in999 contact number',
        'in999 support email', 'in999 help', 'in999 contact',
        'in999 login not working', 'in999 app not working', 'in999 account blocked',
        'in999 payment pending', 'in999 verification failed',
        'in999 deposit methods', 'in999 deposit failed',
        'in999 withdrawal problem', 'in999 withdrawal pending',
        'in999', 'in999 login', 'in999 download', 'in999 register'
    ],
    alternates: { canonical: '/in999-customer-support/' },
    openGraph: {
        title: 'In999 Customer Support – Contact & Help Channels 2026',
        description: 'In999 customer support contact methods. In999 customer care, helpline, support channels for login, withdrawal, deposit issues.',
        type: 'article', locale: 'en_US', siteName: 'In999',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'In999 Customer Support – Contact & Help',
        description: 'In999 support contact methods, customer care channels, troubleshooting guides 2026.',
    },
};

export default function CustomerSupportPage() {
    const faqSchema = {
        "@context": "https://schema.org", "@type": "FAQPage",
        "mainEntity": [
            { "@type": "Question", "name": "What is In999 customer care number?", "acceptedAnswer": { "@type": "Answer", "text": "In999 does NOT have a phone helpline. Official In999 customer support is available through: 1) In-app live chat (24/7, 1-4 hour response). 2) Email: contact@webin999.app for guide queries. 3) Official Telegram channel. Beware of scammers using phone/WhatsApp." } },
            { "@type": "Question", "name": "How to contact In999 support?", "acceptedAnswer": { "@type": "Answer", "text": "Contact In999 support through: In-app live chat (fastest, 24/7), email contact@webin999.app, or official Telegram channel. For deposit/withdrawal issues, use the in-app self-service center first." } },
            { "@type": "Question", "name": "In999 login not working – what to do?", "acceptedAnswer": { "@type": "Answer", "text": "If In999 login not working: Check internet, verify mobile number, clear app cache, update to latest In999 APK, disable VPN, reset password via Forgot Password. Contact in-app support if issue persists." } },
            { "@type": "Question", "name": "In999 app not working – how to fix?", "acceptedAnswer": { "@type": "Answer", "text": "If In999 app not working: Force close and reopen, clear cache, check storage space, update APK, reinstall from official source. Ensure Android 6+ with 2GB RAM." } },
            { "@type": "Question", "name": "In999 account blocked – what to do?", "acceptedAnswer": { "@type": "Answer", "text": "If In999 account blocked: Contact in-app support with registered number. Complete pending KYC. Do NOT create new account. Common reasons: multiple accounts, suspicious activity, incomplete KYC." } },
            { "@type": "Question", "name": "In999 payment pending – how to resolve?", "acceptedAnswer": { "@type": "Answer", "text": "If In999 payment pending: For deposits, use self-service 'Deposit Not Receive' and submit UTR. For withdrawals, wait 1-3 business days, then use 'Withdrawal Problem' in self-service." } },
            { "@type": "Question", "name": "In999 verification failed – what to do?", "acceptedAnswer": { "@type": "Answer", "text": "If In999 verification (KYC) failed: Ensure clear photos of Aadhaar/PAN, take selfie in good lighting, verify bank details match ID name. Resubmit via Account → KYC. Contact support if rejected again." } }
        ]
    };
    const breadcrumbSchema = {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "In999", "item": "https://webin999.app/" },
            { "@type": "ListItem", "position": 2, "name": "In999 Customer Support", "item": "https://webin999.app/in999-customer-support/" }
        ]
    };

    return (
        <article className="prose prose-blue max-w-none">
            <nav className="mb-6 text-sm">
                <ol className="flex space-x-2 text-gray-700">
                    <li><Link href="/" className="hover:text-blue-700 transition">In999</Link></li>
                    <li>/</li>
                    <li className="text-gray-900 font-medium">In999 Customer Support</li>
                </ol>
            </nav>

            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 border-b pb-4">
                In999 Customer Support 2026 – Contact, Help &amp; Support Channels
            </h1>

            <p className="text-lg text-gray-700 mb-6">
                Need <strong>In999 customer support</strong>? Looking for <strong>In999 support contact</strong> details? This is the complete guide to all <strong>In999 customer care</strong> channels. Get help for <strong>In999 login not working</strong>, <strong>In999 app not working</strong>, <strong>In999 account blocked</strong>, <strong>In999 payment pending</strong>, <strong>In999 verification failed</strong>, <strong>In999 deposit failed</strong>, and all other issues.
            </p>

            {/* Support Channels */}
            <section className="mb-10 bg-blue-50 p-6 rounded-xl border border-blue-200">
                <h2 className="text-2xl font-bold text-blue-900 mb-4">In999 Support Contact – Official Channels</h2>
                <p className="mb-4 text-gray-700">Searching for <strong>In999 customer care number</strong>, <strong>In999 helpline number</strong>, or <strong>In999 contact number</strong>? Here are all official <strong>In999 customer support</strong> methods:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-white p-5 rounded-lg border text-center">
                        <p className="text-3xl mb-2">💬</p>
                        <h3 className="font-bold text-gray-800 text-sm mb-1 mt-0">In-App Live Chat</h3>
                        <p className="text-xs text-gray-600 mb-1">Available 24/7</p>
                        <p className="text-xs text-green-600 font-bold mb-0">⚡ Fastest – 1-4 hour response</p>
                    </div>
                    <div className="bg-white p-5 rounded-lg border text-center">
                        <p className="text-3xl mb-2">📧</p>
                        <h3 className="font-bold text-gray-800 text-sm mb-1 mt-0">Email Support</h3>
                        <p className="text-xs text-gray-600 mb-1">contact@webin999.app</p>
                        <p className="text-xs text-blue-700 font-bold mb-0">For guide-related queries</p>
                    </div>
                    <div className="bg-white p-5 rounded-lg border text-center">
                        <p className="text-3xl mb-2">📱</p>
                        <h3 className="font-bold text-gray-800 text-sm mb-1 mt-0">Telegram Community</h3>
                        <p className="text-xs text-gray-600 mb-1">Official channel</p>
                        <a href="https://t.me/+0iFBQ9ADJPgyMjU1" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-700 font-bold">Join Channel →</a>
                    </div>
                </div>
                <div className="rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-white p-1">
                    <img src="/assets/customer_support.png" alt="In999 Customer Support Interface" width="400" height="800" className="w-full h-auto" />
                </div>
                <p className="text-sm text-red-700 bg-red-50 p-4 rounded-lg border-l-4 border-red-400 mt-4 mb-0 font-medium">
                    ⚠️ <strong>Safety Warning:</strong> In999 does <strong>NOT</strong> have a phone helpline. Scammers often use WhatsApp/phone claiming to be In999 support. Always use official in-app chat.
                </p>
            </section>

            {/* Self-Service Center */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">In999 Self-Service Center – Resolve Issues Yourself</h2>
                <p className="mb-4 text-gray-700">Many issues can be resolved without contacting <strong>In999 customer support</strong> directly using the self-service center:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-green-700 mb-2 mt-0">💳 In999 Deposit Failed / Payment Pending</h3>
                        <p className="text-sm text-gray-700 mb-2">If <strong>In999 deposit failed</strong> or <strong>In999 payment pending</strong>:</p>
                        <ol className="list-decimal pl-4 text-sm text-gray-600 space-y-1 mb-0">
                            <li>Go to Self-Service Center</li>
                            <li>Choose &quot;Deposit Not Receive&quot;</li>
                            <li>Press &quot;Submit UTR&quot;</li>
                            <li>Fill UTR number + Receiver UPI ID</li>
                            <li>Upload receipt photo → Confirm</li>
                        </ol>
                    </div>
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-yellow-700 mb-2 mt-0">💸 In999 Withdrawal Problem / Pending</h3>
                        <p className="text-sm text-gray-700 mb-2">If <strong>In999 withdrawal pending</strong> or <strong>In999 withdrawal problem</strong>:</p>
                        <ol className="list-decimal pl-4 text-sm text-gray-600 space-y-1 mb-0">
                            <li>Wait 1-3 business days</li>
                            <li>If not received, go to Self-Service</li>
                            <li>Choose &quot;Withdrawal Problem&quot;</li>
                            <li>Press &quot;Submit PDF Statement&quot;</li>
                            <li>Upload PDF bank statement → Submit</li>
                        </ol>
                    </div>
                </div>
            </section>

            {/* Common Issues */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Common Issues &amp; Solutions</h2>

                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-red-700 mb-2 mt-0">🔐 In999 Login Not Working</h3>
                        <p className="text-sm text-gray-700 mb-2">If <strong>In999 login not working</strong>:</p>
                        <ul className="list-disc pl-4 text-sm text-gray-600 space-y-1 mb-2">
                            <li>Check internet – switch WiFi ↔ mobile data</li>
                            <li>Verify mobile number and password</li>
                            <li>Clear <strong>In999 app</strong> cache</li>
                            <li>Update to <Link href="/in999-download" className="text-blue-700 hover:underline">latest In999 APK</Link></li>
                            <li>Use &quot;Forgot Password&quot; to reset</li>
                            <li>Disable VPN if active</li>
                        </ul>
                        <p className="text-xs text-gray-700 mb-0">Full guide: <Link href="/in999-login" className="text-blue-700 hover:underline">In999 Login Troubleshooting</Link></p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-blue-700 mb-2 mt-0">📲 In999 App Not Working</h3>
                        <p className="text-sm text-gray-700 mb-2">If <strong>In999 app not working</strong>:</p>
                        <ul className="list-disc pl-4 text-sm text-gray-600 space-y-1 mb-2">
                            <li>Force close and reopen</li>
                            <li>Clear cache (Settings → Apps → In999 → Clear Cache)</li>
                            <li>Check requirements: Android 6.0+, 2GB+ RAM</li>
                            <li>Reinstall from official website</li>
                        </ul>
                        <p className="text-xs text-gray-700 mb-0">Full guide: <Link href="/help#app-issues" className="text-blue-700 hover:underline">In999 App Troubleshooting</Link></p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-purple-700 mb-2 mt-0">🔒 In999 Account Blocked</h3>
                        <p className="text-sm text-gray-700 mb-2">If <strong>In999 account blocked</strong>:</p>
                        <ul className="list-disc pl-4 text-sm text-gray-600 space-y-1 mb-2">
                            <li>Contact in-app support with registered number</li>
                            <li>Complete any pending KYC verification</li>
                            <li>Do NOT create a new account</li>
                            <li>Common causes: multiple accounts, suspicious activity, incomplete KYC</li>
                        </ul>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-orange-700 mb-2 mt-0">❌ In999 Verification Failed</h3>
                        <p className="text-sm text-gray-700 mb-2">If <strong>In999 verification failed</strong> (KYC rejected):</p>
                        <ul className="list-disc pl-4 text-sm text-gray-600 space-y-1 mb-2">
                            <li>Ensure clear, unblurred photos of Aadhaar/PAN</li>
                            <li>Take selfie in good lighting, no sunglasses</li>
                            <li>Verify bank account name matches ID name</li>
                            <li>Resubmit via Account → KYC</li>
                            <li>Contact support if rejected twice</li>
                        </ul>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-green-700 mb-2 mt-0">💳 In999 Deposit Methods</h3>
                        <p className="text-sm text-gray-700 mb-2"><strong>In999 deposit methods</strong> available for Indian users:</p>
                        <ul className="list-disc pl-4 text-sm text-gray-600 space-y-1 mb-0">
                            <li><strong>UPI:</strong> Paytm, PhonePe, Google Pay, BHIM</li>
                            <li><strong>Bank Transfer:</strong> IMPS, NEFT</li>
                            <li><strong>AR Wallet:</strong> Alternative payment method</li>
                            <li><strong>Minimum deposit:</strong> ₹100</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Tips for Faster Resolution */}
            <section className="mb-10 bg-green-50 p-6 rounded-xl border border-green-200">
                <h2 className="text-2xl font-bold text-green-900 mb-4">⚡ Tips for Faster In999 Support Resolution</h2>
                <ol className="list-decimal pl-5 space-y-2 text-gray-700 text-sm mb-0">
                    <li><strong>Use Self-Service first</strong> – Most issues are resolved here without waiting</li>
                    <li><strong>Have details ready</strong> – Transaction ID, UTR, amount, date, screenshots</li>
                    <li><strong>Be specific</strong> – Describe the exact error message you see</li>
                    <li><strong>Include screenshots</strong> – Photos help support team identify issues faster</li>
                    <li><strong>Use in-app chat</strong> – Faster than email (1-4 hour vs 24-48 hour response)</li>
                    <li><strong>Be patient with withdrawals</strong> – Allow 1-3 business days before escalating</li>
                    <li><strong>Check our Help Center</strong> – Many answers at <Link href="/help" className="text-blue-700 hover:underline">In999 Help</Link></li>
                </ol>
            </section>

            {/* FAQ */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">In999 Customer Support FAQ</h2>
                <div className="space-y-4">
                    <details className="group bg-white border rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">📞 What is In999 customer care number?</summary><div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">In999 has <strong>no phone helpline</strong>. Use in-app live chat (24/7, 1-4 hr response). Email: contact@webin999.app. <a href="https://t.me/+0iFBQ9ADJPgyMjU1" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">Telegram</a> for community help.</div></details>
                    <details className="group bg-white border rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">🔐 In999 login not working – what to do?</summary><div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">Check internet, verify credentials, clear cache, update app, disable VPN, try Forgot Password. See <Link href="/in999-login" className="text-blue-700 hover:underline">In999 Login Guide</Link>.</div></details>
                    <details className="group bg-white border rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">📲 In999 app not working – how to fix?</summary><div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">Force close, clear cache, check Android 6+/2GB RAM, <Link href="/in999-download" className="text-blue-700 hover:underline">update In999 APK</Link>, reinstall from official website.</div></details>
                    <details className="group bg-white border rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">🔒 In999 account blocked – what to do?</summary><div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">Contact in-app support. Complete pending KYC. Do NOT create new account. See <Link href="/help#account-issues" className="text-blue-700 hover:underline">account troubleshooting</Link>.</div></details>
                    <details className="group bg-white border rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">💸 In999 payment pending – how to resolve?</summary><div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">For deposits: Self-Service → &quot;Deposit Not Receive&quot; → Submit UTR. For withdrawals: wait 1-3 days, then Self-Service → &quot;Withdrawal Problem&quot;.</div></details>
                    <details className="group bg-white border rounded-lg shadow-sm"><summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">❌ In999 verification failed – what to do?</summary><div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">Clear photos of Aadhaar/PAN, selfie in good lighting, bank name must match ID. Resubmit KYC. Contact support if rejected twice.</div></details>
                </div>
            </section>

            {/* Internal Links */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">More In999 Guides</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link href="/help" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group"><h3 className="text-lg font-bold text-blue-800 group-hover:text-blue-700 mb-1 mt-0">❓ In999 Help Center</h3><p className="text-sm text-gray-600 mb-0">Complete FAQ and troubleshooting.</p></Link>
                    <Link href="/in999-review" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group"><h3 className="text-lg font-bold text-green-800 group-hover:text-green-600 mb-1 mt-0">✅ In999 Review</h3><p className="text-sm text-gray-600 mb-0">Is In999 legit? Safety analysis.</p></Link>
                    <Link href="/in999-bonus" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group"><h3 className="text-lg font-bold text-orange-800 group-hover:text-orange-600 mb-1 mt-0">🎁 In999 Bonuses</h3><p className="text-sm text-gray-600 mb-0">All bonus offers and rewards.</p></Link>
                    <Link href="/in999-download" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group"><h3 className="text-lg font-bold text-purple-800 group-hover:text-purple-600 mb-1 mt-0">📥 In999 Download</h3><p className="text-sm text-gray-600 mb-0">Get latest In999 APK.</p></Link>
                </div>
            </section>

            {/* Final CTA */}
            <section className="mb-8 bg-gradient-to-r from-green-600 to-blue-700 p-8 rounded-xl text-white text-center">
                <h2 className="text-2xl font-bold text-white mb-3 border-0">New to In999? Register Now</h2>
                <p className="text-green-100 mb-4">Join <strong>In999</strong> with invite code <strong>117163839580</strong>. Get <strong>In999 welcome bonus</strong>.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="https://www.in999tt.com/#/register?invitationCode=117163839580" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center bg-white text-green-800 font-bold py-3 px-8 rounded-lg hover:bg-green-50 transition no-underline text-lg">Register on In999 →</a>
                    <Link href="/in999-login" className="inline-flex justify-center items-center bg-green-700 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-800 transition no-underline text-lg">Already Registered? Login →</Link>
                </div>
            </section>

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        </article>
    );
}
