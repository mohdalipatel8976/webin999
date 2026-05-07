import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms and Conditions outlining the rules, regulations, and guidelines for using the IN999 Game platform.',
  alternates: { canonical: '/terms-and-conditions/' },
};

export default function TermsAndConditions() {
  return (
    <article className="prose prose-blue max-w-none">
      <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 border-b pb-4">
        Terms and Conditions
      </h1>

      <p className="text-gray-700 mb-4">Welcome to IN999!</p>
      
      <p className="text-gray-700 mb-6">
        These terms and conditions outline the rules and regulations for the use of IN999's Website, located at https://webin999.app.
      </p>

      <p className="text-gray-700 mb-6">
        By accessing this website we assume you accept these terms and conditions. Do not continue to use IN999 if you do not agree to take all of the terms and conditions stated on this page.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Cookies</h2>
      <p className="text-gray-700 mb-6">
        We employ the use of cookies. By accessing IN999, you agreed to use cookies in agreement with the IN999's Privacy Policy.
        Most interactive websites use cookies to let us retrieve the user's details for each visit.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">License</h2>
      <p className="text-gray-700 mb-6">
        Unless otherwise stated, IN999 and/or its licensors own the intellectual property rights for all material on IN999. All intellectual property rights are reserved. You may access this from IN999 for your own personal use subjected to restrictions set in these terms and conditions.
      </p>

      <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
        <li>Republish material from IN999</li>
        <li>Sell, rent or sub-license material from IN999</li>
        <li>Reproduce, duplicate or copy material from IN999</li>
        <li>Redistribute content from IN999</li>
      </ul>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">User Responsibilities</h2>
      <p className="text-gray-700 mb-6">
        Users are entirely responsible for their own accounts and the security of their login credentials. Any activity taking place under a user's account will be their sole responsibility. We reserve the right to suspend or terminate accounts that breach these guidelines or partake in suspicious activity.
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Removal of links from our website</h2>
      <p className="text-gray-700 mb-6">
        If you find any link on our Website that is offensive for any reason, you are free to contact and inform us any moment. We will consider requests to remove links but we are not obligated to or so or to respond to you directly.
      </p>

      <p className="text-gray-700 mb-6">
        We do not ensure that the information on this website is correct, we do not warrant its completeness or accuracy; nor do we promise to ensure that the website remains available or that the material on the website is kept up to date.
      </p>
    </article>
  );
}
