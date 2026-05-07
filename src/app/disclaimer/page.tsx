import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Disclaimer for IN999 Game Official Website. Important liability and risk information.',
  alternates: { canonical: '/disclaimer/' },
};

export default function Disclaimer() {
  return (
    <article className="prose prose-blue max-w-none">
      <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 border-b pb-4">
        Disclaimer
      </h1>

      <p className="text-gray-700 mb-4">
        If you require any more information or have any questions about our site's disclaimer, please feel free to contact us.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Disclaimers for IN999</h2>
      <p className="text-gray-700 mb-6">
        All the information on this website - https://webin999.app - is published in good faith and for general information purpose only. IN999 does not make any warranties about the completeness, reliability and accuracy of this information. Any action you take upon the information you find on this website (IN999), is strictly at your own risk. IN999 will not be liable for any losses and/or damages in connection with the use of our website.
      </p>

      <p className="text-gray-700 mb-6">
        From our website, you can visit other websites by following hyperlinks to such external sites. While we strive to provide only quality links to useful and ethical websites, we have no control over the content and nature of these sites. These links to other websites do not imply a recommendation for all the content found on these sites. Site owners and content may change without notice and may occur before we have the opportunity to remove a link which may have gone 'bad'.
      </p>

      <p className="text-gray-700 mb-6">
        Please be also aware that when you leave our website, other sites may have different privacy policies and terms which are beyond our control. Please be sure to check the Privacy Policies of these sites as well as their "Terms of Service" before engaging in any business or uploading any information.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Financial and Gaming Disclaimer</h2>
      <p className="text-gray-700 mb-6">
        The games, predictions, and earning opportunities discussed on this platform involve financial risk. Results are not guaranteed, and past performance does not indicate future results. Only participate with funds you can afford to lose. We strongly advise users to play responsibly and consult their local state laws regarding the legality of real-money gaming or skill-based predictions before participating.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Consent</h2>
      <p className="text-gray-700 mb-6">
        By using our website, you hereby consent to our disclaimer and agree to its terms.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Update</h2>
      <p className="text-gray-700 mb-6">
        Should we update, amend or make any changes to this document, those changes will be prominently posted here.
      </p>
    </article>
  );
}
