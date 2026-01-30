import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials | RVA Snow Removal",
  description:
    "Read what homeowners and businesses around Richmond say about working with RVA Snow Removal and John Albus.",
};

const testimonials = [
  {
    quote:
      "John had our lot cleared before employees arrived, even during a heavy overnight storm. Communication was excellent.",
    name: "Karen P.",
    location: "Richmond, VA",
  },
  {
    quote:
      "Reliable, fair pricing, and always shows up when he says he will. We use RVA Snow Removal every winter.",
    name: "Marcus L.",
    location: "Glen Allen, VA",
  },
  {
    quote:
      "Our HOA sidewalks and driveways stay safe thanks to John and his crew. Residents notice the difference.",
    name: "Shelley R.",
    location: "Midlothian, VA",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-slate-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Customers Say
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            A few words from homeowners, HOAs, and local businesses who trust
            RVA Snow Removal during winter weather.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm"
            >
              <p className="text-slate-700 italic mb-4">“{t.quote}”</p>
              <p className="font-semibold text-slate-900">{t.name}</p>
              <p className="text-sm text-slate-500">{t.location}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}