import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact the IN999 Game Official Website support team. Send your queries regarding registration, bonuses, or downloads.',
  alternates: { canonical: '/contact-us/' },
};

export default function ContactUs() {
  return (
    <article className="prose prose-blue max-w-none">
      <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 border-b pb-4">
        Contact Us
      </h1>

      <p className="text-gray-700 mb-6">
        Have questions about <strong>IN999</strong>? Whether you need help with registration, the download process, claiming your sign-up bonus, or understanding how our platform works, our team is here to assist you.
      </p>

      <div className="bg-gray-50 border border-gray-300 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-0">Reach Out directly:</h2>
        <ul className="list-disc pl-6 space-y-2 mb-0">
          <li><strong>Email:</strong> <a href="mailto:support@in999.club" className="text-blue-700 hover:underline">support@in999.club</a></li>
          <li><strong>Telegram:</strong> <a href="https://t.me/+0iFBQ9ADJPgyMjU1" className="text-blue-700 hover:underline">Join Official Telegram for Support</a></li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-4">Send Us a Query</h2>
      <p className="text-gray-700 mb-6">
        Alternatively, please fill out the form below and our support team will get back to you within 24-48 hours.
      </p>

      <form className="bg-white shadow-md rounded-lg p-8 border border-gray-300 max-w-2xl">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Full Name
          </label>
          <input 
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
            id="name" 
            type="text" 
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
            Email Address
          </label>
          <input 
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
            id="email" 
            type="email" 
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="subject">
            Subject
          </label>
          <select 
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-white" 
            id="subject"
          >
            <option>General Inquiry</option>
            <option>Registration Issue</option>
            <option>App Download Problem</option>
            <option>Bonus and Rewards</option>
            <option>Other</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">
            Your Message
          </label>
          <textarea 
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-32 resize-none" 
            id="message" 
            placeholder="Type your query here..."
            required
          ></textarea>
        </div>

        <div className="flex items-center justify-between">
          <button 
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-6 rounded focus:outline-none focus:shadow-outline transition duration-200" 
            type="button"
          >
            Send Message
          </button>
        </div>
      </form>
    </article>
  );
}
