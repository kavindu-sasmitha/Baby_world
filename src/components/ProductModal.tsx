"use client";

import { useEffect } from "react";
import Image from "next/image";
import { CheckCircle2, MessageCircle, ShieldCheck, Truck, X } from "lucide-react";
import {
  ProductItem,
  WHATSAPP_DISPLAY,
  buildItemInquiryMessage,
  buildWhatsAppUrl,
} from "@/data/catalog";

interface ProductModalProps {
  product: ProductItem | null;
  categoryName: string;
  accent: "blue" | "pink";
  onClose: () => void;
}

export default function ProductModal({
  product,
  categoryName,
  accent,
  onClose,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = buildWhatsAppUrl(buildItemInquiryMessage(product.name));
  const isPink = accent === "pink";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E293B]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden border border-sky-100 max-h-[92vh] flex flex-col"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="වසන්න"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 text-[#1E293B] hover:text-[#EC4899] shadow-md hover:scale-105 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto grid grid-cols-1 md:grid-cols-12">
          {/* Modal Photo */}
          <div className="md:col-span-6 relative aspect-[4/3] md:aspect-auto md:min-h-[340px] bg-[#E0F2FE]/40">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Modal Details */}
          <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold mb-3 ${
                  isPink
                    ? "bg-[#FCE7F3] text-[#EC4899]"
                    : "bg-[#E0F2FE] text-[#2563EB]"
                }`}
              >
                {categoryName}
              </span>

              <h3
                id="product-modal-title"
                className="text-xl sm:text-2xl font-extrabold text-[#1E293B] leading-snug"
              >
                {product.name}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.fullDesc}
              </p>

              <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[#1E293B]">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>බබාගේ සමට සුදුසු සෞඛ්‍යාරක්ෂිත ප්‍රමිතිය</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#EC4899] shrink-0" />
                  <span>තොග සහ වර්ණ පිළිබඳ WhatsApp මගින් විමසන්න</span>
                </li>
                <li className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>දිවයින පුරා ඩිලිවරි සම්පූර්ණයෙන්ම නොමිලේ</span>
                </li>
              </ul>
            </div>

            <div className="pt-2 space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#16A34A] hover:bg-green-700 text-white text-sm sm:text-base font-bold px-5 py-3.5 shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>WhatsApp මගින් විමසන්න</span>
              </a>
              <p className="text-center text-xs text-slate-500">
                අමතන්න හෝ WhatsApp: {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
