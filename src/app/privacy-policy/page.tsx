import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for IN999 Game Official Website. Learn how we collect, use, and protect your data.',
  alternates: { canonical: '/privacy-policy/' },
};

export default function PrivacyPolicy() {
  return (
    <article className="prose prose-blue max-w-none">
      <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 border-b pb-4">
        Privacy Policy
      </h1>

      <p className="text-gray-700 mb-4">
        At IN999, accessible from our official website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by IN999 and how we use it.
      </p>

      <p className="text-gray-700 mb-6">
        If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Log Files</h2>
      <p className="text-gray-700 mb-6">
        IN999 follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users' movement on the website, and gathering demographic information.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Cookies and Web Beacons</h2>
      <p className="text-gray-700 mb-6">
        Like any other website, IN999 uses "cookies". These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Children's Information</h2>
      <p className="text-gray-700 mb-6">
        Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.
        <br/><br/>
        IN999 does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Online Privacy Policy Only</h2>
      <p className="text-gray-700 mb-6">
        This Privacy Policy applies only to our online activities and is valid for visitors to our website with regards to the information that they shared and/or collect in IN999. This policy is not applicable to any information collected offline or via channels other than this website.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Consent</h2>
      <p className="text-gray-700 mb-6">
        By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
      </p>
    </article>
  );
}
