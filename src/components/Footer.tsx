import Image from "next/image";
import { MessageCircle, Phone, Truck } from "lucide-react";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/catalog";

export default function Footer() {
  const generalWhatsAppUrl = buildWhatsAppUrl(
    "ආයුබෝවන් Baby World! මට භාණ්ඩ පිළිබඳ විස්තර දැනගන්න පුළුවන්ද?"
  );

  return (
    <>
      <footer
        id="contact"
        className="bg-gradient-to-b from-[#E0F2FE]/45 to-[#FCE7F3]/50 border-t border-sky-100 text-[#1E293B] pt-14 pb-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-sky-200/70">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow-sm bg-white shrink-0">
                  <Image
                    src="/images/baby-world-logo.jpg"
                    alt="Baby World"
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <span className="text-2xl font-extrabold tracking-tight">
                  <span className="text-[#2563EB]">Baby</span>{" "}
                  <span className="text-[#EC4899]">World</span>
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                පුංචි පැටියාගේ සතුට සහ සෞඛ්‍යාරක්ෂාව වෙනුවෙන් ආදරයෙන් තෝරාගත්
                බිළිඳු හා මව් භාණ්ඩ එකම තැනකින්.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] border border-sky-100 shadow-xs">
                <Truck className="w-4 h-4 text-[#EC4899]" />
                <span>දිවයින පුරා ඩිලිවරි නොමිලේ!</span>
              </div>
            </div>

            {/* Quick Navigation */}
            <div>
              <h3 className="text-base font-extrabold text-[#1E293B] mb-4">
                ඉක්මන් පිවිසුම්
              </h3>
              <ul className="space-y-2.5 text-sm font-medium text-slate-700">
                <li>
                  <a
                    href="#home"
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    මුල් පිටුව
                  </a>
                </li>
                <li>
                  <a
                    href="#catalog"
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    භාණ්ඩ වර්ග
                  </a>
                </li>
                <li>
                  <a
                    href="#packages"
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    විශේෂ පැකේජ්
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    අප හා සම්බන්ධ වන්න
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h3 className="text-base font-extrabold text-[#1E293B] mb-4">
                අප හා සම්බන්ධ වන්න
              </h3>
              <div className="space-y-3 text-sm">
                <a
                  href="tel:+94769482011"
                  className="flex items-center gap-3 rounded-2xl bg-white/90 border border-sky-100 p-3 hover:border-[#2563EB] transition-colors shadow-xs"
                >
                  <span className="w-9 h-9 rounded-full bg-[#E0F2FE] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">දුරකථන / WhatsApp</p>
                    <p className="font-bold text-[#1E293B]">{WHATSAPP_DISPLAY}</p>
                  </div>
                </a>

                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-white/90 border border-green-100 p-3 hover:border-[#16A34A] transition-colors shadow-xs"
                >
                  <span className="w-9 h-9 rounded-full bg-green-100 text-[#16A34A] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">සෘජු WhatsApp සේවාව</p>
                    <p className="font-bold text-[#16A34A]">
                      WhatsApp මගින් පණිවිඩයක් එවන්න
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61596804227079"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-white/90 border border-pink-100 p-3 hover:border-[#EC4899] transition-colors shadow-xs"
                >
                  <span className="w-9 h-9 rounded-full bg-[#FCE7F3] text-[#EC4899] flex items-center justify-center shrink-0">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.3H7.5v3.2h2.7V22h3.3z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">Facebook</p>
                    <p className="font-bold text-[#1E293B]">
                      Baby World නිල Facebook පිටුව
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 text-center text-xs sm:text-sm text-slate-600">
            © 2026 Baby World. සියලුම හිමිකම් ඇවිරිණි. | සෞඛ්‍යාරක්ෂිත බිළිඳු
            භාණ්ඩ ප්‍රදර්ශන වෙබ් අඩවිය
          </div>
        </div>
      </footer>

      {/* Fixed Floating Green WhatsApp Button */}
      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp මගින් විමසන්න"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#16A34A] hover:bg-green-700 text-white font-bold px-4 py-3.5 sm:px-5 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
      >
        <MessageCircle className="w-6 h-6 shrink-0" />
        <span className="text-xs sm:text-sm hidden sm:inline">
          WhatsApp මගින් විමසන්න
        </span>
      </a>
    </>
  );
}
