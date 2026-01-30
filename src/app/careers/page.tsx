import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | RVA Snow Removal",
  description:
    "Join the RVA Snow Removal team and help keep Richmond-area properties safe during winter storms.",
};

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-slate-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Join Our Winter Crew
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto mb-6">
            RVA Snow Removal periodically adds experienced drivers and sidewalk
            crew members for the winter season.
          </p>
          <p className="text-slate-300 max-w-xl mx-auto">
            To be considered, email a short introduction and your experience to
            <span className="font-semibold"> albusjohn23@gmail.com</span> and
            include “RVA Snow Removal Position” in the subject line.
          </p>
        </div>
      </section>
    </div>
  );
}