import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <section className="max-w-2xl mx-auto px-4 py-12">
      <div className="p-8 rounded-2xl bg-white shadow-sm space-y-4 text-center">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Contact
        </p>
        <h1 className="text-3xl font-bold">Let&apos;s connect</h1>
        <p className="text-gray-600">
          Found a bug or have feedback? Reach out anytime.
        </p>
        <div className="space-y-3">
          <a
            href="https://github.com/yourname/yourrepo"
            className="inline-block px-5 py-3 rounded-md bg-black text-white font-semibold"
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub
          </a>
          <Link
            to="/"
            className="inline-block px-5 py-3 rounded-md bg-gray-100 text-gray-800 font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Contact;
