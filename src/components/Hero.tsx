import Image from "next/image";
import {
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { HERO_IMAGE, buildWhatsAppUrl } from "@/data/catalog";

export default function Hero() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    "ආයුබෝවන් Baby World! මට බබාලගේ සහ අම්මලාගේ භාණ්ඩ පිළිබඳ විස්තර දැනගන්න පුළුවන්ද?"
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#E0F2FE] via-white to-[#FCE7F3] py-12 sm:py-16 lg:py-22"
    >
      {/* Decorative soft pastel glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#2563EB]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#EC4899]/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-pink-200 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#EC4899] shadow-xs mb-6">
              <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span>අලුත උපන් බබාලාගේ හා අම්මලාගේ විශ්වාසවන්ත තෝතැන්න</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E293B] leading-tight sm:leading-tight tracking-tight">
              ඔබේ පැටියාට අවශ්‍ය හැමදේම{" "}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#EC4899] bg-clip-text text-transparent">
                එකම තැනකින්!
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              අලුත ඉපදෙන ඔබේ බබාටත්, අම්මාටත් අවශ්‍ය සෞඛ්‍යාරක්ෂිත සියලුම
              දේවල් ආදරයෙන් තෝරාගන්න. දිවයින පුරා ඩිලිවරි නොමිලේ!
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#catalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold px-7 py-3.5 shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
              >
                <span>භාණ්ඩ බලන්න</span>
              </a>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#FCE7F3]/50 text-[#1E293B] border-2 border-[#EC4899]/40 hover:border-[#EC4899] font-semibold px-7 py-3.5 shadow-xs transition-all text-sm sm:text-base"
              >
                <MessageCircle className="w-5 h-5 text-[#16A34A] shrink-0" />
                <span>WhatsApp මගින් විමසන්න</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center justify-center lg:justify-start gap-2.5 bg-white/85 backdrop-blur-xs border border-sky-100 rounded-2xl px-3.5 py-2.5 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-[#2563EB] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#1E293B]">
                  100% සෞඛ්‍යාරක්ෂිතයි
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2.5 bg-white/85 backdrop-blur-xs border border-pink-100 rounded-2xl px-3.5 py-2.5 shadow-xs">
                <Truck className="w-5 h-5 text-[#EC4899] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#1E293B]">
                  ඩිලිවරි නොමිලේ
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2.5 bg-white/85 backdrop-blur-xs border border-sky-100 rounded-2xl px-3.5 py-2.5 shadow-xs">
                <HeartHandshake className="w-5 h-5 text-[#2563EB] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#1E293B]">
                  භාණ්ඩ වර්ග 47+ ක්
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#E0F2FE]">
                <Image
                  src={HERO_IMAGE}
                  alt="සුවපහසු ඇතිරිල්ලක නිදා සිටින සුන්දර අලුත උපන් බිළිඳෙක්"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/30 via-transparent to-transparent" />
              </div>

              {/* Floating Soft Boutique Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-white/95 backdrop-blur-md border border-pink-100 rounded-2xl p-3.5 shadow-lg flex items-center gap-3 max-w-xs mx-auto sm:mx-0">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#E0F2FE] shrink-0">
                  <Image
                    src="/images/baby-world-logo.jpg"
                    alt="Baby World සලකුණ"
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-[#1E293B]">
                    <span className="text-[#2563EB]">Baby</span>{" "}
                    <span className="text-[#EC4899]">World</span> වෙතින්
                  </p>
                  <p className="text-xs text-slate-600">
                    ඔබට අවශ්‍ය ඕනෑම භාණ්ඩයක් WhatsApp මගින් විමසන්න
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
