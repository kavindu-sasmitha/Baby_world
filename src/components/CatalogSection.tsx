"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Baby,
  Bath,
  Eye,
  HeartHandshake,
  MessageCircle,
  Milk,
  Search,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
  ToyBrick,
  X,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  CATEGORIES,
  CategoryId,
  ProductItem,
  buildItemInquiryMessage,
  buildWhatsAppUrl,
} from "@/data/catalog";
import ProductModal from "./ProductModal";

const CATEGORY_ICONS: Record<CategoryId, typeof Baby> = {
  newborn: Baby,
  "diapers-hygiene": ShieldCheck,
  clothes: Shirt,
  feeding: Milk,
  "sleep-bath": Bath,
  "bags-shoes": ShoppingBag,
  "toys-gear": ToyBrick,
  "mother-care": HeartHandshake,
};

export default function CatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const categoryMap = useMemo(() => {
    return new Map(CATEGORIES.map((cat) => [cat.id, cat]));
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of CATALOG_ITEMS) {
      counts[item.categoryId] = (counts[item.categoryId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.categoryId === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const cat = categoryMap.get(item.categoryId);
      const haystack = [
        item.name,
        item.shortDesc,
        item.fullDesc,
        cat?.name ?? "",
        ...item.searchKeywords,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery, categoryMap]);

  const activeCategoryObj =
    selectedCategory === "all" ? null : categoryMap.get(selectedCategory) ?? null;

  return (
    <section id="catalog" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] text-[#2563EB] px-4 py-1.5 text-xs sm:text-sm font-semibold mb-3">
            <Sparkles className="w-4 h-4" />
            <span>සම්පූර්ණ භාණ්ඩ නාමාවලිය</span>
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1E293B] tracking-tight">
            අපගේ භාණ්ඩ වර්ග සහ අයිතම
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            ඔබට අවශ්‍ය භාණ්ඩය සොයා, ඡායාරූප පරීක්ෂා කර සෘජුවම WhatsApp හරහා
            විමසන්න. ඕනෑම අයිතමයක් මත ක්ලික් කර වැඩි විස්තර බලන්න.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="w-5 h-5 text-[#2563EB] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ඔබට අවශ්‍ය භාණ්ඩය සොයන්න..."
              aria-label="ඔබට අවශ්‍ය භාණ්ඩය සොයන්න"
              className="w-full rounded-2xl border-2 border-[#E0F2FE] focus:border-[#2563EB] bg-white pl-12 pr-12 py-3.5 text-sm sm:text-base text-[#1E293B] placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-4 focus:ring-[#E0F2FE] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="සෙවුම හිස් කරන්න"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-slate-400 hover:text-[#EC4899] hover:bg-[#FCE7F3] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="භාණ්ඩ වර්ග පෙරහන"
          className="flex items-center gap-2.5 overflow-x-auto pb-3 sm:pb-0 sm:flex-wrap sm:justify-center mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-gradient-to-r from-[#2563EB] to-[#EC4899] text-white shadow-md"
                : "bg-[#E0F2FE]/60 text-[#1E293B] hover:bg-[#E0F2FE] border border-sky-100"
            }`}
          >
            <span>සියලුම භාණ්ඩ</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                selectedCategory === "all"
                  ? "bg-white/25 text-white"
                  : "bg-white text-[#2563EB]"
              }`}
            >
              {CATALOG_ITEMS.length}
            </span>
          </button>

          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isSelected = selectedCategory === category.id;
            const isPink = category.accent === "pink";

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? isPink
                      ? "bg-[#EC4899] text-white shadow-md"
                      : "bg-[#2563EB] text-white shadow-md"
                    : isPink
                    ? "bg-[#FCE7F3]/70 text-[#1E293B] hover:bg-[#FCE7F3] border border-pink-100"
                    : "bg-[#E0F2FE]/60 text-[#1E293B] hover:bg-[#E0F2FE] border border-sky-100"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isSelected
                      ? "text-white"
                      : isPink
                      ? "text-[#EC4899]"
                      : "text-[#2563EB]"
                  }`}
                />
                <span>{category.name}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    isSelected
                      ? "bg-white/25 text-white"
                      : isPink
                      ? "bg-white text-[#EC4899]"
                      : "bg-white text-[#2563EB]"
                  }`}
                >
                  {categoryCounts[category.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category / Results Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#1E293B]">
              {activeCategoryObj ? activeCategoryObj.name : "සියලුම භාණ්ඩ"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              භාණ්ඩ {filteredItems.length} ක් පෙන්වයි
            </p>
          </div>
          {(selectedCategory !== "all" || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="text-xs sm:text-sm font-semibold text-[#EC4899] hover:text-[#2563EB] underline underline-offset-4 cursor-pointer"
            >
              සියලුම භාණ්ඩ පෙන්වන්න
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl bg-gradient-to-br from-[#E0F2FE]/50 to-[#FCE7F3]/50 border border-sky-100 p-10 text-center max-w-xl mx-auto">
            <p className="text-lg font-bold text-[#1E293B]">
              ඔබ සෙවූ භාණ්ඩය හමු නොවීය
            </p>
            <p className="text-sm text-slate-600 mt-2">
              වෙනත් වචනයකින් සොයා බලන්න හෝ සියලුම භාණ්ඩ පරීක්ෂා කරන්න. ඔබට
              අවශ්‍ය ඕනෑම දෙයක් WhatsApp හරහා අපෙන් විමසිය හැක.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="rounded-full bg-[#2563EB] text-white text-sm font-semibold px-6 py-2.5 shadow-sm hover:bg-blue-700 transition-colors cursor-pointer"
              >
                සියලුම භාණ්ඩ පෙන්වන්න
              </button>
              <a
                href={buildWhatsAppUrl(
                  `ආයුබෝවන් Baby World! මට "${searchQuery}" පිළිබඳ විස්තර දැනගන්න පුළුවන්ද?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] text-white text-sm font-semibold px-6 py-2.5 shadow-sm hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp හරහා අහන්න</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const cat = categoryMap.get(item.categoryId);
              const isPink = cat?.accent === "pink";
              const itemWhatsAppUrl = buildWhatsAppUrl(
                buildItemInquiryMessage(item.name)
              );

              return (
                <article
                  key={item.id}
                  onClick={() => setActiveProduct(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveProduct(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${item.name} - වැඩි විස්තර බලන්න`}
                  className="group rounded-2xl bg-white border border-sky-100/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E0F2FE]/40">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-xs text-[#1E293B] text-xs font-semibold px-3 py-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Eye className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>විස්තර බලන්න</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <span
                      className={`self-start inline-block rounded-full px-3 py-1 text-[11px] font-semibold mb-2.5 ${
                        isPink
                          ? "bg-[#FCE7F3] text-[#EC4899]"
                          : "bg-[#E0F2FE] text-[#2563EB]"
                      }`}
                    >
                      {cat?.shortName}
                    </span>

                    <h4 className="text-base font-bold text-[#1E293B] leading-snug mb-1.5 group-hover:text-[#2563EB] transition-colors">
                      {item.name}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-4">
                      {item.shortDesc}
                    </p>

                    <div className="mt-auto pt-2">
                      <a
                        href={itemWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#EC4899] hover:opacity-95 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs hover:shadow-md transition-all"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>WhatsApp මගින් විමසන්න</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <ProductModal
        product={activeProduct}
        categoryName={
          activeProduct
            ? categoryMap.get(activeProduct.categoryId)?.name ?? ""
            : ""
        }
        accent={
          activeProduct
            ? categoryMap.get(activeProduct.categoryId)?.accent ?? "blue"
            : "blue"
        }
        onClose={() => setActiveProduct(null)}
      />
    </section>
  );
}
