import { Metadata } from "next";
import { FaSnowflake, FaUserShield, FaTruck, FaHandshake } from "react-icons/fa";

export const metadata: Metadata = {
  title: "About | RVA Snow Removal",
  description:
    "Learn about RVA Snow Removal and owner-operator John Albus, proudly serving Greater Richmond with 24/7 snow and ice management.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-slate-900 via-sky-900 to-slate-900 py-20">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sky-200 mb-4 text-sm font-semibold uppercase tracking-wide">
              <FaSnowflake />
              <span>About RVA Snow Removal</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Local, Reliable Snow Removal for Greater Richmond
            </h1>
            <p className="text-lg md:text-xl text-slate-100 leading-relaxed">
              RVA Snow Removal is owned and operated by John Albus, providing
              fast, dependable snow and ice management for homes and businesses
              across Central Virginia.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                Meet John Albus
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                John has spent years working in exterior property services and
                understands how critical it is to keep driveways, parking lots,
                and walkways safe when winter weather hits. RVA Snow Removal was
                started to give Richmond-area property owners a responsive,
                professional partner they can call any time snow or ice becomes
                a problem.
              </p>
              <p className="text-slate-700 leading-relaxed">
                As a local owner-operator, you&apos;ll often see John on-site
                during storms, checking conditions, talking with customers, and
                making sure every job is done right.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaUserShield className="mt-1 text-sky-500" />
                <p className="text-slate-700">
                  Fully insured and equipped with commercial-grade plows,
                  spreaders, and de-icing products.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <FaTruck className="mt-1 text-sky-500" />
                <p className="text-slate-700">
                  Fleet sized for both residential driveways and larger
                  commercial lots across Greater Richmond.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <FaHandshake className="mt-1 text-sky-500" />
                <p className="text-slate-700">
                  Clear communication, fair pricing, and reliable arrival times
                  whenever winter weather rolls in.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}