import Image from "next/image";
import { Check, Gift, Hospital, MessageCircle, Sparkles } from "lucide-react";
import { PACKAGE_IMAGES, buildWhatsAppUrl } from "@/data/catalog";

const PACKAGES = [
  {
    id: "hospital-bag",
    title: "රෝහල් බෑග් පැකේජ්",
    badge: "අම්මාට සහ අලුත උපන් බබාට",
    description:
      "අලුත උපන් බබාට සහ අම්මාට රෝහලට ගෙනයාමට අවශ්‍ය සියලුම දේවල් ඔබේ අවශ්‍යතාවය අනුව සකසා ගත හැක.",
    highlights: [
      "බේබි ෂර්ට්, කපු නැපි, හිස්වැසුම් හා අත්වැසුම්",
      "ස්වැඩ්ල් බ්ලැන්කට්, බේබි ටවල් හා මැකින්ටොෂ් රෙදි",
      "මැටර්නිටි පෑඩ්ස් සහ අම්මාට අවශ්‍ය සියලුම දේවල්",
    ],
    image: PACKAGE_IMAGES.hospitalBag,
    imageAlt: "අලුත උපන් බබාට සහ අම්මාට සකසන ලද රෝහල් බෑග් පැකේජය",
    accent: "blue" as const,
    whatsappMessage:
      "ආයුබෝවන් Baby World! මට රෝහල් බෑග් පැකේජ් පිළිබඳ විස්තර දැනගන්න පුළුවන්ද?",
  },
  {
    id: "gift-pack",
    title: "බේබි තෑගි පැකේජ්",
    badge: "ආදරණීය තිළිණ එකතුව",
    description:
      "බබා බලන්න යන විට දීමට ඉතාමත් අලංකාරව සැකසූ තෑගි පැකේජ්.",
    highlights: [
      "නිල්, රෝස හෝ මෘදු පැස්ටල් වර්ණවලින් අලංකාර ඇසුරුම්",
      "රොම්පර්ස්, බේබි ටවල්, සෙල්ලම් බඩු සහ සනීපාරක්ෂක ද්‍රව්‍ය",
      "ඔබ කැමති අයිතම ඇතුළත් කර විශේෂයෙන් සකසා ගැනීමේ හැකියාව",
    ],
    image: PACKAGE_IMAGES.giftPack,
    imageAlt: "බබා බලන්න යන විට දීමට අලංකාරව සැකසූ බේබි තෑගි පැකේජය",
    accent: "pink" as const,
    whatsappMessage:
      "ආයුබෝවන් Baby World! මට බේබි තෑගි පැකේජ් පිළිබඳ විස්තර දැනගන්න පුළුවන්ද?",
  },
];

export default function PackagesSection() {
  return (
    <section
      id="packages"
      className="py-14 sm:py-20 bg-gradient-to-b from-white via-[#E0F2FE]/35 to-[#FCE7F3]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F3] text-[#EC4899] px-4 py-1.5 text-xs sm:text-sm font-semibold mb-3">
            <Sparkles className="w-4 h-4" />
            <span>විශේෂයෙන් සැකසූ පැකේජ්</span>
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1E293B] tracking-tight">
            විශේෂ පැකේජ් එකතුව
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            ඔබේ අවශ්‍යතාවයට ගැළපෙන පරිදි පහසුවෙන් වෙන්කරවා ගත හැකි රෝහල් බෑග්
            සහ තෑගි පැකේජ්.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PACKAGES.map((pkg) => {
            const isPink = pkg.accent === "pink";
            const Icon = isPink ? Gift : Hospital;

            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-6 sm:p-8 border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                  isPink
                    ? "bg-gradient-to-br from-[#FCE7F3]/90 via-white to-[#FCE7F3]/60 border-pink-200/80"
                    : "bg-gradient-to-br from-[#E0F2FE]/90 via-white to-[#E0F2FE]/60 border-sky-200/80"
                }`}
              >
                <div>
                  {/* Package Image */}
                  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border-2 border-white shadow-sm mb-6 group">
                    <Image
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-xs bg-white/95 ${
                        isPink ? "text-[#EC4899]" : "text-[#2563EB]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{pkg.badge}</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E293B]">
                    {pkg.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.highlights.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1E293B]"
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            isPink
                              ? "bg-[#FCE7F3] text-[#EC4899]"
                              : "bg-[#E0F2FE] text-[#2563EB]"
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <a
                    href={buildWhatsAppUrl(pkg.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl text-white text-sm sm:text-base font-bold px-6 py-3.5 shadow-md hover:shadow-lg transition-all ${
                      isPink
                        ? "bg-[#EC4899] hover:bg-pink-600"
                        : "bg-[#2563EB] hover:bg-blue-700"
                    }`}
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>පැකේජ් විස්තර WhatsApp කරන්න</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
