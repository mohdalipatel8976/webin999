import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'In999 Help – FAQ, Troubleshooting, Customer Support & Guide India 2026',
    description: 'In999 help center. In999 FAQ, In999 troubleshooting, In999 customer care number, In999 support email. How to fix In999 login problems, In999 withdrawal issues, In999 deposit not received, In999 OTP not coming. Complete In999 help guide India 2026.',
    keywords: [
        'in999 help', 'in999 help center', 'in999 faq', 'in999 frequently asked questions',
        'in999 troubleshooting', 'in999 problem', 'in999 issue', 'in999 not working',
        'in999 customer care', 'in999 customer care number', 'in999 customer support',
        'in999 helpline number', 'in999 contact number', 'in999 support email',
        'in999 login problem', 'in999 login not working', 'in999 login issue',
        'in999 otp not coming', 'in999 otp problem', 'in999 otp not received',
        'in999 withdrawal problem', 'in999 withdrawal not received', 'in999 withdrawal pending',
        'in999 withdrawal failed', 'in999 money not received',
        'in999 deposit problem', 'in999 deposit not received', 'in999 deposit failed',
        'in999 deposit pending', 'in999 recharge problem',
        'in999 app not working', 'in999 app crash', 'in999 app not opening',
        'in999 app update', 'in999 app error',
        'in999 account blocked', 'in999 account suspended', 'in999 forgot password',
        'in999 password reset', 'in999 change password', 'in999 kyc verification',
        'in999 register problem', 'in999 sign up problem',
        'in999 real or fake', 'is in999 safe',
        'in999', 'in999 login', 'in999 download', 'in999 register',
    ],
    alternates: { canonical: '/help/' },
    openGraph: {
        title: 'In999 Help – FAQ, Troubleshooting & Support India 2026',
        description: 'In999 help center. Fix In999 login, withdrawal, deposit, OTP problems. In999 customer care contact. Complete FAQ India 2026.',
        type: 'article',
        locale: 'en_US',
        siteName: 'In999',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'In999 Help Center – Troubleshooting & Support 2026',
        description: 'In999 FAQ, troubleshooting, customer care. Fix login, withdrawal, deposit issues. In999 help India 2026.',
    },
};

export default function HelpPage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "In999 login not working – how to fix?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If In999 login is not working: 1) Check your internet connection. 2) Verify mobile number and password are correct. 3) Clear app cache or browser cache. 4) Update to latest In999 APK. 5) Try forgot password to reset. 6) Disable VPN if active. 7) Contact In999 customer support via in-app chat."
                }
            },
            {
                "@type": "Question",
                "name": "In999 OTP not coming – what to do?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If In999 OTP not received: 1) Wait 60 seconds before resending. 2) Check SMS inbox (not WhatsApp). 3) Ensure DND is off for transactional SMS. 4) Try switching between WiFi and mobile data. 5) Restart your phone. 6) Contact your telecom provider if SMS services are down."
                }
            },
            {
                "@type": "Question",
                "name": "In999 deposit not received – how to fix?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If In999 deposit is not received: 1) Check if money was deducted from your bank/UPI. 2) Wait 5-30 minutes for bank processing. 3) If still not arrived, go to self-service, choose 'Deposit Not Receive', press 'Submit UTR', fill UTR number and Receiver UPI id, upload receipt photo, and press 'Confirm'. Our team updates status every 30 minutes."
                }
            },
            {
                "@type": "Question",
                "name": "In999 withdrawal not received – why?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If In999 withdrawal is not received: 1) Normal processing is 2-24 hours. 2) Due to banking delays, it may take 1-3 business days. 3) if not received after 3 days, choose 'Withdrawal Problem' in self-service, press 'Submit PDF Statement', fill PDF password if applicable, and upload PDF bank statement file. Check status via 'Progress Query'."
                }
            },
            {
                "@type": "Question",
                "name": "AR Wallet Recharge Problem – what to do?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "To fix AR Wallet recharge: Choose amount -> Enter amount -> Choose 'Buy' -> Save QR Code/Scan for transfer -> Enter UTR number -> Choose 'Next' -> Upload receipt -> Choose 'Payment Completed'. Warning: Uploading false data will permanently freeze your AR wallet."
                }
            },
            {
                "@type": "Question",
                "name": "AR Wallet Withdrawal Issue – how to resolve?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "For AR Wallet withdrawal: 1) Click ARPAY on withdrawal button. 2) Enter amount and platform password. 3) Check ARB amount in AR Wallet by pressing 'Check on AR wallet'. 4) Click to enter wallet to convert ARB to INR."
                }
            },
            {
                "@type": "Question",
                "name": "In999 app not working / In999 app crash – solution?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If In999 app not working: 1) Force close and reopen. 2) Clear app cache (Settings → Apps → In999 → Clear Cache). 3) Check if newer version available. 4) Uninstall and reinstall from official website. 5) Ensure Android 6+ with 2GB+ RAM. 6) Free storage space on device."
                }
            },
            {
                "@type": "Question",
                "name": "In999 account blocked or suspended – what to do?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In999 account may be blocked for: multiple accounts, suspicious activity, or incomplete KYC. To resolve: 1) Contact In999 customer support via email or in-app. 2) Provide your registered mobile number. 3) Complete any pending KYC verification. 4) Do not create a new account – this may result in permanent ban."
                }
            },
            {
                "@type": "Question",
                "name": "How to reset In999 password? / In999 forgot password?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "To reset In999 password: 1) Go to In999 login page. 2) Tap 'Forgot Password'. 3) Enter registered mobile number. 4) Verify OTP. 5) Create new password (8+ characters). 6) Login with new password. If OTP doesn't arrive, contact In999 customer care."
                }
            },
            {
                "@type": "Question",
                "name": "What is In999 customer care number?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In999 customer care is available through: 1) In-app live chat (24/7, fastest – usually 1-4 hour response). 2) Email: contact@webin999.app for guide queries. 3) Official In999 Telegram channel for community support. There is no phone helpline – in-app chat is the primary method."
                }
            },
            {
                "@type": "Question",
                "name": "In999 KYC verification – how to complete?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In999 KYC verification: 1) Go to Account → KYC/Verification. 2) Upload Aadhaar card or PAN card photo. 3) Take a selfie for face verification. 4) Enter bank account or UPI details. 5) Wait 24-48 hours for approval. KYC is required for withdrawals above ₹500."
                }
            },
            {
                "@type": "Question",
                "name": "In999 withdrawal failed – reasons and fix?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In999 withdrawal fails due to: 1) Incorrect UPI ID or bank details – double-check. 2) KYC not completed. 3) Minimum withdrawal ₹100 not met. 4) Wagering requirement not fulfilled on bonus funds. 5) Technical issue – retry after 1 hour. 6) Contact support if persistent."
                }
            },
            {
                "@type": "Question",
                "name": "How to update In999 app?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "To update In999 app: 1) Open In999 app – if update available, a popup appears. 2) Or visit the official In999 download page. 3) Download latest APK. 4) Install over existing app (data preserved). 5) Login with same credentials. Updating fixes bugs and improves performance."
                }
            },
            {
                "@type": "Question",
                "name": "Is In999 real or fake? Is In999 safe to use?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In999 is a real platform with verified withdrawals and 4.6/5 trust rating. In999 is safe when using the official app (HTTPS encrypted, standard permissions). Avoid third-party MOD APKs. Always download from the official website. See our detailed safety review."
                }
            }
        ]
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "In999", "item": "https://webin999.app/" },
            { "@type": "ListItem", "position": 2, "name": "In999 Help", "item": "https://webin999.app/help/" }
        ]
    };

    return (
        <article className="prose prose-blue max-w-none">
            <nav className="mb-6 text-sm">
                <ol className="flex space-x-2 text-gray-700">
                    <li><Link href="/" className="hover:text-blue-700 transition">In999</Link></li>
                    <li>/</li>
                    <li className="text-gray-900 font-medium">In999 Help Center</li>
                </ol>
            </nav>

            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 border-b pb-4">
                In999 Help Center – FAQ, Troubleshooting &amp; Customer Support India 2026
            </h1>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Welcome to the <strong>In999 help center</strong>. Find solutions for <strong>In999 login problems</strong>,
                <strong> In999 withdrawal issues</strong>, <strong>In999 deposit not received</strong>, <strong>In999 OTP not coming</strong>,
                <strong> In999 app not working</strong>, and more. Get <strong>In999 customer care</strong> contact details and
                step-by-step <strong>In999 troubleshooting</strong> guides. If you&apos;re new, <a href="https://www.in999tt.com/#/register?invitationCode=117163839580" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline font-bold">register on In999</a> with code <strong>117163839580</strong>.
            </p>

            {/* Quick Help Navigation */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Quick Help – Jump to Your Issue</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <a href="#login-issues" className="block p-3 bg-red-50 border border-red-200 rounded-lg text-center hover:bg-red-100 transition text-sm font-medium text-red-800 no-underline">🔐 Login Problems</a>
                    <a href="#otp-issues" className="block p-3 bg-orange-50 border border-orange-200 rounded-lg text-center hover:bg-orange-100 transition text-sm font-medium text-orange-800 no-underline">📱 OTP Not Coming</a>
                    <a href="#withdrawal-issues" className="block p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-center hover:bg-yellow-100 transition text-sm font-medium text-yellow-800 no-underline">💸 Withdrawal Issues</a>
                    <a href="#deposit-issues" className="block p-3 bg-green-50 border border-green-200 rounded-lg text-center hover:bg-green-100 transition text-sm font-medium text-green-800 no-underline">💳 Deposit Problems</a>
                    <a href="#app-issues" className="block p-3 bg-blue-50 border border-blue-200 rounded-lg text-center hover:bg-blue-100 transition text-sm font-medium text-blue-800 no-underline">📲 App Not Working</a>
                    <a href="#ar-wallet" className="block p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-center hover:bg-indigo-100 transition text-sm font-medium text-indigo-800 no-underline">👛 AR Wallet Issues</a>
                    <a href="#account-issues" className="block p-3 bg-purple-50 border border-purple-200 rounded-lg text-center hover:bg-purple-100 transition text-sm font-medium text-purple-800 no-underline">🔒 Account Blocked</a>
                </div>
            </section>

            {/* Customer Support Contact */}
            <section className="mb-10 bg-blue-50 p-6 rounded-xl border border-blue-200">
                <h2 className="text-2xl font-bold text-blue-900 mb-4">In999 Customer Care – Contact &amp; Support Channels</h2>
                <p className="mb-4 text-gray-700">
                    Searching for <strong>In999 customer care number</strong>, <strong>In999 helpline number</strong>, or <strong>In999 contact number</strong>?
                    Here are all official <strong>In999 customer support</strong> channels:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-white p-4 rounded-lg border text-center">
                        <p className="text-2xl mb-1">💬</p>
                        <h3 className="font-bold text-gray-800 text-sm mb-1 mt-0">In-App Live Chat</h3>
                        <p className="text-xs text-gray-600 mb-1">24/7 • Fastest method</p>
                        <p className="text-xs text-green-600 font-medium mb-0">Response: 1-4 hours</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border text-center">
                        <p className="text-2xl mb-1">📧</p>
                        <h3 className="font-bold text-gray-800 text-sm mb-1 mt-0">Email Support</h3>
                        <p className="text-xs text-gray-600 mb-1">contact@webin999.app</p>
                        <p className="text-xs text-blue-700 font-medium mb-0">Guide queries only</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border text-center">
                        <p className="text-2xl mb-1">📱</p>
                        <h3 className="font-bold text-gray-800 text-sm mb-1 mt-0">Telegram Community</h3>
                        <p className="text-xs text-gray-600 mb-1">Official channel</p>
                        <a href="https://t.me/+0iFBQ9ADJPgyMjU1" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-700 font-medium">Join Channel →</a>
                    </div>
                </div>
                <div className="rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-white p-1 max-w-sm mb-6">
                    <img src="/assets/customer_support.png" alt="In999 Customer Support Channels" width="400" height="800" className="w-full h-auto" />
                </div>
                <p className="text-sm text-red-700 bg-red-50 p-4 rounded-lg border-l-4 border-red-400 mb-0 font-medium">
                    ⚠️ <strong>Safety Warning:</strong> In999 does NOT have a phone helpline. Scammers often use WhatsApp/phone. Always use official in-app chat for secure assistance.
                </p>
            </section>

            {/* Login Issues */}
            <section id="login-issues" className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">🔐 In999 Login Problems – Troubleshooting</h2>

                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-red-700 mb-2 mt-0">In999 Login Not Working / In999 Login Issue</h3>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li>Check internet connection – switch between WiFi and mobile data</li>
                            <li>Verify mobile number is correct (with +91)</li>
                            <li>Check password – use &quot;Forgot Password&quot; if unsure</li>
                            <li>Clear <strong>In999 app</strong> cache: Settings → Apps → In999 → Clear Cache</li>
                            <li>Update to latest <Link href="/in999-download" className="text-blue-700 hover:underline"><strong>In999 APK</strong></Link></li>
                            <li>Disable VPN – <strong>In999</strong> may block VPN connections</li>
                            <li>Try browser login instead of app (or vice versa)</li>
                        </ol>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-red-700 mb-2 mt-0">In999 Forgot Password / In999 Password Reset</h3>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li>Go to <Link href="/in999-login" className="text-blue-700 hover:underline"><strong>In999 login</strong></Link> page</li>
                            <li>Tap &quot;Forgot Password&quot; link</li>
                            <li>Enter your registered mobile number</li>
                            <li>Verify OTP sent to your number</li>
                            <li>Create new password (8+ characters, mix of letters/numbers/symbols)</li>
                            <li>Login with new password</li>
                        </ol>
                    </div>
                </div>
            </section>

            {/* OTP Issues */}
            <section id="otp-issues" className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">📱 In999 OTP Not Coming – Fixes</h2>
                <div className="bg-white p-4 rounded-lg border shadow-sm">
                    <h3 className="text-base font-bold text-orange-700 mb-2 mt-0">In999 OTP Not Received / In999 OTP Problem</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-2">
                        <li>Wait full 60 seconds before tapping &quot;Resend OTP&quot;</li>
                        <li>Check <strong>SMS inbox</strong> – NOT WhatsApp or Telegram</li>
                        <li>Ensure DND (Do Not Disturb) is OFF for transactional SMS</li>
                        <li>Switch between WiFi and mobile data</li>
                        <li>Restart your phone and try again</li>
                        <li>Check if your SIM has balance and SMS service is active</li>
                        <li>Contact telecom provider if SMS service is down in your area</li>
                        <li>Try after 30 minutes – server may be experiencing high load</li>
                    </ol>
                    <p className="text-xs text-gray-700 mb-0">
                        <strong>Airtel/Jio/Vi users:</strong> Dial your provider&apos;s DND deactivation number to ensure transactional SMS are not blocked.
                    </p>
                </div>
            </section>

            {/* Withdrawal Issues */}
            <section id="withdrawal-issues" className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">💸 In999 Withdrawal Problems – Solutions</h2>
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-yellow-700 mb-2 mt-0">In999 Withdrawal Not Received / In999 Withdrawal Pending</h3>
                        <p className="text-sm text-gray-600 mb-2 italic">Due to complex banking procedures in India, status may show "Completed" before funds arrive.</p>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-3 font-medium">
                            <li>Allow 1-3 business days to receive the funds.</li>
                            <li>If not received after 3 days, choose <strong>"Withdrawal Problem"</strong> in self-service.</li>
                            <li>Press <strong>"Submit PDF Statement"</strong>.</li>
                            <li>Fill in PDF Password if applicable.</li>
                            <li>Upload PDF Bank Statement File.</li>
                        </ol>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li>Check status: Account → Transaction History</li>
                            <li>Normal <strong>In999 withdrawal time</strong> is 2-24 hours</li>
                            <li>UPI withdrawals are faster than bank transfers</li>
                            <li>Weekends/holidays may cause delays</li>
                            <li>Ensure <strong>In999 KYC</strong> is completed (required above ₹500)</li>
                        </ol>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-red-700 mb-2 mt-0">In999 Withdrawal Failed – Reasons</h3>
                        <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li><strong>Incorrect UPI ID</strong> – double-check your UPI ID format (name@upi)</li>
                            <li><strong>Wrong bank details</strong> – verify account number and IFSC</li>
                            <li><strong>KYC not complete</strong> – complete Aadhaar/PAN verification first</li>
                            <li><strong>Below minimum</strong> – <strong>In999 minimum withdrawal</strong> is ₹100</li>
                            <li><strong>Wagering requirement</strong> – bonus funds may need playthrough before withdrawal</li>
                            <li><strong>Technical issue</strong> – retry after 1 hour. If persistent, contact support</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section id="deposit-issues" className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">💳 In999 Deposit Problems – Fixes</h2>
                <div className="bg-white p-4 rounded-lg border shadow-sm">
                    <h3 className="text-base font-bold text-green-700 mb-2 mt-0">In999 Deposit Not Received / In999 Recharge Problem</h3>
                    <p className="text-sm text-gray-600 mb-2 italic font-semibold">Self-Service Resolution Steps:</p>
                    <ol className="list-decimal pl-5 space-y-1 text-gray-700 text-sm mb-4 font-medium">
                        <li>Go to self-service center and choose <strong>"Deposit Not Receive"</strong>.</li>
                        <li>Press the <strong>"Submit UTR"</strong> button.</li>
                        <li>Fill in the <strong>Deposit UTR Number</strong>.</li>
                        <li>Fill in the <strong>Receiver UPI id</strong> used for payment.</li>
                        <li>Upload clear <strong>Receipt Photo</strong>.</li>
                        <li>Press <strong>"Confirm"</strong> to submit query.</li>
                    </ol>
                    <p className="text-sm text-blue-700 bg-blue-50 p-2 rounded mb-4">
                        💡 Our professional team updates payment status every 30 minutes to speed up the arrival of your deposit.
                    </p>
                    <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-2">
                        <li>Check if money was deducted from your bank/UPI app</li>
                        <li>UPI deposits: wait 5 minutes. Bank transfers: wait 30 minutes</li>
                        <li>Check Account → Wallet → Transaction History in <strong>In999 app</strong></li>
                        <li><strong>In999 minimum deposit</strong> is ₹100. Below this amount will fail</li>
                        <li>If using UPI, ensure daily UPI limit is not exhausted</li>
                    </ol>
                </div>
            </section>

            {/* AR Wallet Issues */}
            <section id="ar-wallet" className="mb-10">
                <h2 className="text-2xl font-bold text-indigo-900 mb-4 border-b pb-2">👛 In999 AR Wallet Problems – Guide</h2>
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-indigo-700 mb-2 mt-0">AR Wallet Recharge Problem</h3>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-3">
                            <li>Choose the amount to buy in the <strong>AR Wallet</strong> section.</li>
                            <li>Enter your exact purchase amount.</li>
                            <li>Choose <strong>"Buy"</strong>.</li>
                            <li>Watch the "Demo Video" if it's your first time.</li>
                            <li>Save the QR Code or Scan the code for transfer.</li>
                            <li>Enter the <strong>UTR number</strong> after completing the transfer.</li>
                            <li>Choose <strong>"Next"</strong>.</li>
                            <li>Upload the transaction receipt.</li>
                            <li>Choose <strong>"Payment Completed"</strong>.</li>
                        </ol>
                        <p className="text-xs text-red-600 bg-red-50 p-2 rounded">
                            ⚠️ <strong>Reminder:</strong> Pay authentically and do not upload false data. Malicious orders or false data will permanently freeze your right to use the AR wallet.
                        </p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-indigo-700 mb-2 mt-0">AR Wallet Withdrawal Issue</h3>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li>Click <strong>ARPAY</strong> on the withdrawal button.</li>
                            <li>Enter withdrawal amount and your platform password.</li>
                            <li>System will transfer ARB to your AR wallet account.</li>
                            <li>Check your ARB amount by pressing <strong>"Check on AR Wallet"</strong>.</li>
                            <li>To convert ARB to INR, click to enter the wallet and proceed to next step.</li>
                        </ol>
                    </div>
                </div>
            </section>

            {/* App Issues */}
            <section id="app-issues" className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">📲 In999 App Not Working – Troubleshooting</h2>
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-blue-700 mb-2 mt-0">In999 App Crash / In999 App Not Opening</h3>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li>Force close app: Recent Apps → Swipe In999 away → Reopen</li>
                            <li>Clear cache: Settings → Apps → In999 → Storage → Clear Cache</li>
                            <li>Ensure enough storage space (500MB+ free recommended)</li>
                            <li>Check minimum requirements: Android 6.0+, 2GB+ RAM</li>
                            <li>Update to latest version from <Link href="/in999-download" className="text-blue-700 hover:underline"><strong>In999 download page</strong></Link></li>
                            <li>Uninstall → Reinstall from official website (data in your account is safe)</li>
                            <li>Restart your phone</li>
                        </ol>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-blue-700 mb-2 mt-0">In999 App Update – How to Update</h3>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li>Open <strong>In999 app</strong> – update popup appears if available</li>
                            <li>Or visit <Link href="/in999-download" className="text-blue-700 hover:underline"><strong>In999 download</strong></Link> page</li>
                            <li>Download latest APK and install over existing (data preserved)</li>
                            <li>Login with same mobile number and password</li>
                        </ol>
                    </div>
                </div>
            </section>

            {/* Account Issues */}
            <section id="account-issues" className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">🔒 In999 Account Issues</h2>
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-purple-700 mb-2 mt-0">In999 Account Blocked / In999 Account Suspended</h3>
                        <p className="text-sm text-gray-600 mb-2">Accounts may be blocked for:</p>
                        <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm mb-2">
                            <li>Multiple accounts from same device/number</li>
                            <li>Suspicious or fraudulent activity detected</li>
                            <li>Incomplete KYC verification (deadline passed)</li>
                            <li>Terms of service violation</li>
                        </ul>
                        <p className="text-sm text-gray-600 mb-0"><strong>To resolve:</strong> Contact in-app support with your registered mobile number. Provide any requested documents. Do NOT create a new account – this may result in permanent ban.</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-purple-700 mb-2 mt-0">In999 KYC Verification – How to Complete</h3>
                        <ol className="list-decimal pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li>Open In999 app → Account → KYC / Verification</li>
                            <li>Upload clear photo of Aadhaar card (front &amp; back) or PAN card</li>
                            <li>Take a selfie for face verification (good lighting, no sunglasses)</li>
                            <li>Enter bank account details or UPI ID for withdrawals</li>
                            <li>Submit and wait 24-48 hours for approval</li>
                            <li>KYC is mandatory for withdrawals above ₹500</li>
                        </ol>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <h3 className="text-base font-bold text-purple-700 mb-2 mt-0">In999 Register Problem / In999 Sign Up Issue</h3>
                        <div className="mb-4 rounded-lg overflow-hidden border">
                            <img src="/assets/register.png" alt="In999 Registration Guide" className="w-full h-auto" />
                        </div>
                        <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm mb-0">
                            <li><strong>&quot;Mobile already registered&quot;</strong> – you already have an account. Use <Link href="/in999-login" className="text-blue-700 hover:underline"><strong>In999 login</strong></Link></li>
                            <li><strong>OTP not arriving</strong> – see <a href="#otp-issues" className="text-blue-700 hover:underline">OTP troubleshooting</a> above</li>
                            <li><strong>Invite code not working</strong> – use code <strong>117163839580</strong> or <a href="https://www.in999tt.com/#/register?invitationCode=117163839580" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">direct link</a></li>
                            <li><strong>Page not loading</strong> – clear cache, try different browser, disable VPN</li>
                            <li>Full guide: <Link href="/in999-invite-code-withdrawal-support" className="text-blue-700 hover:underline"><strong>In999 Register Guide</strong></Link></li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Common Mistakes Link */}
            <section className="mb-10 bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                <h2 className="text-2xl font-bold text-yellow-900 mb-3">⚠️ Avoid Common In999 Mistakes</h2>
                <p className="text-gray-700 mb-4">
                    Many <strong>In999</strong> problems come from avoidable mistakes. Read our dedicated guide to prevent issues before they happen:
                </p>
                <Link href="/avoiding-common-in999-mistakes" className="inline-flex items-center bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-yellow-700 transition no-underline">
                    Read: Avoiding Common In999 Mistakes →
                </Link>
            </section>

            {/* FAQ Section */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions – In999 Help</h2>
                <div className="space-y-4">
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            🔐 In999 login not working – how to fix?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            Check internet, verify number/password, clear cache, update app, disable VPN, try forgot password. Full steps in <a href="#login-issues" className="text-blue-700 hover:underline">login troubleshooting</a> above.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            📱 In999 OTP not coming – what to do?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            Wait 60s, check SMS (not WhatsApp), disable DND, switch WiFi/data, restart phone. Full steps in <a href="#otp-issues" className="text-blue-700 hover:underline">OTP troubleshooting</a> above.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            💸 In999 withdrawal not received – why?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm font-medium">
                            Status may show "Completed" before funds arrive. If not received after 3 days, use "Withdrawal Problem" in self-service, submit PDF statement, and upload PDF bank statement file. Check via "Progress Query".
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            💳 In999 deposit not received – how to fix?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm font-medium">
                            If money deducted but not credited after 30 mins, go to self-service center, choose "Deposit Not Receive", "Submit UTR", fill UTR &amp; Receiver UPI ID, and upload receipt. We update status every 30 mins.
                        </div>
                    </details>
                    <details className="group bg-indigo-50 border border-indigo-200 rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-indigo-900 group-open:bg-indigo-100 transition">
                            👛 AR Wallet Recharge Problem – how to buy?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t border-indigo-200 pt-4 text-sm">
                            Choose amount &rarr; Buy &rarr; Scan QR &rarr; Enter UTR &rarr; Upload receipt &rarr; Payment Completed. Warning: False data freezes wallet.
                        </div>
                    </details>
                    <details className="group bg-indigo-50 border border-indigo-200 rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-indigo-900 group-open:bg-indigo-100 transition">
                            👛 AR Wallet Withdrawal Issue – how to resolve?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t border-indigo-200 pt-4 text-sm">
                            Click ARPAY &rarr; Enter amount &amp; password &rarr; Check ARB in wallet &rarr; Convert ARB to INR inside wallet.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            📲 In999 app not working – solution?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            Force close, clear cache, check Android 6+/2GB RAM requirement, update APK, reinstall from official site.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            🔒 In999 account blocked – what to do?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            Contact in-app support with registered number. Complete pending KYC. Do NOT create new account. Resolution takes 1-3 days.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            🔑 How to reset In999 password?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            Login page → Forgot Password → Enter number → Verify OTP → Create new password. See <Link href="/in999-login" className="text-blue-700 hover:underline">In999 login guide</Link>.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            📞 What is In999 customer care number?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            No phone helpline. Use in-app live chat (24/7, 1-4 hr response). Email: contact@webin999.app. Official Telegram for community help.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            📋 How to complete In999 KYC?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            Account → KYC → Upload Aadhaar/PAN → Selfie → Bank details → Submit. Approval: 24-48 hrs. Required for withdrawals above ₹500.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            ❌ In999 withdrawal failed – reasons?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            Wrong UPI/bank details, incomplete KYC, below ₹100 minimum, bonus wagering not met, or technical issue. Fix details and retry.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            🔄 How to update In999 app?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            In-app update popup or <Link href="/in999-download" className="text-blue-700 hover:underline">download page</Link> → get latest APK → install over existing. Data preserved. Login with same credentials.
                        </div>
                    </details>
                    <details className="group bg-white border rounded-lg shadow-sm">
                        <summary className="cursor-pointer font-medium p-4 text-gray-800 group-open:bg-gray-50 transition">
                            ✅ Is In999 real or fake? Is In999 safe?
                        </summary>
                        <div className="px-4 pb-4 text-gray-600 border-t pt-4 text-sm">
                            In999 is real (verified withdrawals, 4.6/5 trust). Safe when using official app (HTTPS encrypted). Avoid MOD APKs. See <Link href="/in999-invite-code-withdrawal-support" className="text-blue-700 hover:underline">full review</Link>.
                        </div>
                    </details>
                </div>

                {/* Attendance Bonus Showcase */}
                <div className="mt-12 bg-yellow-50 p-6 rounded-2xl border border-yellow-200 shadow-sm">
                    <h3 className="text-xl font-bold text-yellow-900 mb-3">📅 In999 Attendance Bonus – Reward Guide</h3>
                    <p className="text-sm text-gray-700 mb-6 leading-relaxed">
                        The <strong>In999 attendance bonus</strong> rewards players who log in and play daily. Your reward tier increases with your consecutive attendance streak.
                    </p>
                    <div className="rounded-xl overflow-hidden border-2 border-white shadow-lg bg-white">
                        <img src="/assets/attendance_bonus.png" alt="In999 Attendance Bonus Rewards" className="w-full h-auto" />
                    </div>
                </div>
            </section>

            {/* Internal Links */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">More In999 Guides</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link href="/in999-login" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group">
                        <h3 className="text-lg font-bold text-green-800 group-hover:text-green-600 mb-1 mt-0">🔐 In999 Login Guide</h3>
                        <p className="text-sm text-gray-600 mb-0"><strong>In999 login</strong>, sign in, OTP login, forgot password.</p>
                    </Link>
                    <Link href="/in999-download" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group">
                        <h3 className="text-lg font-bold text-orange-800 group-hover:text-orange-600 mb-1 mt-0">📥 In999 Download APK</h3>
                        <p className="text-sm text-gray-600 mb-0"><strong>In999 download</strong> for Android &amp; iOS.</p>
                    </Link>
                    <Link href="/in999-invite-code-withdrawal-support" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group">
                        <h3 className="text-lg font-bold text-blue-800 group-hover:text-blue-700 mb-1 mt-0">📝 In999 Register &amp; Withdrawal</h3>
                        <p className="text-sm text-gray-600 mb-0"><strong>In999 register</strong>, invite code, withdrawal guide.</p>
                    </Link>
                    <Link href="/avoiding-common-in999-mistakes" className="block p-4 bg-white border rounded-lg hover:shadow-md transition group">
                        <h3 className="text-lg font-bold text-yellow-800 group-hover:text-yellow-800 mb-1 mt-0">⚠️ Avoid Common Mistakes</h3>
                        <p className="text-sm text-gray-600 mb-0">Prevent In999 problems before they happen.</p>
                    </Link>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl overflow-hidden border shadow-sm">
                        <p className="bg-gray-100 p-2 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">In999 Game Dashboard</p>
                        <img src="/assets/game1.png" alt="In999 Games Dashboard" className="w-full h-auto" />
                    </div>
                    <div className="rounded-xl overflow-hidden border shadow-sm">
                        <p className="bg-gray-100 p-2 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Daily Rewards & Real Cash</p>
                        <img src="/assets/cash_everyday.png" alt="In999 Daily Rewards" className="w-full h-auto" />
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="mb-8 bg-gradient-to-r from-green-600 to-blue-700 p-8 rounded-xl text-white text-center">
                <h2 className="text-2xl font-bold text-white mb-3 border-0">New to In999? Register Now</h2>
                <p className="text-green-100 mb-4">
                    Join <strong>In999</strong> with invite code <strong>117163839580</strong>. Get <strong>In999 welcome bonus</strong>. Min deposit ₹100.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="https://www.in999tt.com/#/register?invitationCode=117163839580" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center bg-white text-green-800 font-bold py-3 px-8 rounded-lg hover:bg-green-50 transition no-underline text-lg">
                        Register on In999 →
                    </a>
                    <Link href="/in999-login" className="inline-flex justify-center items-center bg-green-700 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-800 transition no-underline text-lg">
                        Already Registered? Login →
                    </Link>
                </div>
            </section>

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        </article>
    );
}
