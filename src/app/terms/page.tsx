import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | RVA Snow Removal",
  description:
    "Basic terms of service for scheduling and receiving snow removal from RVA Snow Removal.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-slate-900 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-slate-200 max-w-2xl">
            A brief overview of how RVA Snow Removal schedules and performs
            service for residential and commercial customers.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-4xl space-y-6 text-slate-700 leading-relaxed text-sm md:text-base">
          <p>
            All services are scheduled on a best-effort basis around storm
            timing and severity. We prioritize safety and access for all
            customers and may adjust routes based on conditions.
          </p>
          <p>
            By requesting service, you agree that access to your property (gates
            opened, vehicles moved where necessary) will be provided so our
            equipment can safely operate. Detailed seasonal contract terms will
            be provided in writing for contract customers.
          </p>
        </div>
      </section>
    </div>
  );
}