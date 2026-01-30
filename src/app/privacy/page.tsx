import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | RVA Snow Removal",
  description:
    "Privacy policy for RVA Snow Removal and how we handle basic contact information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-slate-900 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-200 max-w-2xl">
            RVA Snow Removal only collects the information you voluntarily
            provide through our contact and quote forms so we can respond to
            your request.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-4xl space-y-6 text-slate-700 leading-relaxed text-sm md:text-base">
          <p>
            We do not sell or share your personal information with third
            parties for marketing purposes. Basic contact details (like your
            name, email, phone, and property address) are used only for
            communicating with you about snow and ice services.
          </p>
          <p>
            If you would like your information removed from our records, please
            email <span className="font-semibold">albusjohn23@gmail.com</span>
            and we will handle your request promptly.
          </p>
        </div>
      </section>
    </div>
  );
}