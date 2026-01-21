import { Button } from "./ui/button";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-4xl font-bold text-purple-500">
          Contact Us
        </h2>

        <p className="text-gray-400">
          Have questions or suggestions? Reach out to us anytime.
        </p>

        <form className="space-y-4 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded bg-gray-900 border border-gray-700 focus:outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 rounded bg-gray-900 border border-gray-700 focus:outline-none"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full px-4 py-3 rounded bg-gray-900 border border-gray-700 focus:outline-none"
          />

          <Button className="w-full bg-purple-600 hover:bg-purple-500">
            Send Message
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
