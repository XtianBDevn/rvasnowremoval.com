import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Winter Tips Blog | RVA Snow Removal",
  description:
    "Seasonal tips from RVA Snow Removal on preparing your property for snow and ice in the Richmond area.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-slate-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Winter Tips Blog
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto mb-6">
            Articles and quick tips on staying safe, preventing ice build-up,
            and getting the most from your snow removal service.
          </p>
          <p className="text-slate-300 max-w-xl mx-auto">
            Posts are coming soon. In the meantime, if you have a specific
            question, feel free to {" "}
            <Link href="/contact" className="text-sky-300 font-semibold hover:underline">
              contact John directly
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}