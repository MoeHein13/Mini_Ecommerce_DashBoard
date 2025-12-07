import { Link } from "react-router-dom";

const AboutPage = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12 space-y-10">
      <header className="space-y-3 text-center">
        <p className="text-xl font-semibold text-gray-500 uppercase tracking-wide">
          About
        </p>
        <h1 className="text-3xl font-bold">
          Built for smooth product browsing
        </h1>
        <p className="text-gray-600">
          ShopHub is a React + TypeScript demo with search, filtering, and a
          simple cart powered by a mock API.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="p-6 rounded-xl bg-white shadow-sm space-y-3">
          <h2 className="text-xl font-semibold">What we do</h2>
          <ul className="space-y-2 text-gray-700 list-disc list-inside">
            <li>
              Curated featured products with fast search and category filtering.
            </li>
            <li>Cart with quantity management and clear totals.</li>
            <li>Mock API for predictable local development.</li>
          </ul>
        </div>
        <div className="p-6 rounded-xl bg-white shadow-sm space-y-3">
          <h2 className="text-xl font-semibold">How it’s built</h2>
          <ul className="space-y-2 text-gray-700 list-disc list-inside">
            <li>React + TypeScript with React Query for data fetching.</li>
            <li>Tailwind utilities for layout and styling.</li>
            <li>
              json-server on port 5500 serving <code>data/db.json</code>.
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center">
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-md bg-black text-white font-semibold"
        >
          Browse products
        </Link>
      </div>
    </section>
  );
};

export default AboutPage;
