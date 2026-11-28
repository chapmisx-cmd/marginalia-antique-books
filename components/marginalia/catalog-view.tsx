"use client";

import React, { useState, useMemo } from "react";
import { BOOKS_CATALOG, BookItem } from "@/data/books";
import { BookCard } from "./book-card";
import { SlidersHorizontal, RotateCcw, Search, BookCheck, X } from "lucide-react";

interface CatalogViewProps {
  onSelectBook: (book: BookItem) => void;
  onOrderBook: (book: BookItem) => void;
}

export function CatalogView({ onSelectBook, onOrderBook }: CatalogViewProps) {
  // Filter states
  const [selectedEpoch, setSelectedEpoch] = useState<string>("ALL");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("Все языки");
  const [selectedCondition, setSelectedCondition] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<string>("rarity");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState<boolean>(false);

  // Epoch options
  const epochOptions: Array<{ value: string; label: string; period: string }> = [
    { value: "ALL", label: "Все эпохи", period: "XV–XX века" },
    { value: "XV-XVIII", label: "XV–XVIII вв.", period: "Инкунабулы и Просвещение" },
    { value: "XIX", label: "XIX в.", period: "Золотой век и ампир" },
    { value: "XX", label: "XX в.", period: "Серебряный век и авангард" },
  ];

  // Language options
  const languageOptions = [
    "Все языки",
    "Русский",
    "Латынь",
    "Французский",
    "Немецкий",
    "Церковнославянский",
  ];

  // Condition options
  const conditionOptions: Array<{ value: string; label: string; note: string }> = [
    { value: "ALL", label: "Все состояния", note: "Без ограничений" },
    { value: "Коллекционное", label: "Коллекционное", note: "Без реставраций и утрат" },
    { value: "С незначительными утратами", label: "С незначительными утратами", note: "Фоксинг, патина, мелкие дефекты" },
    { value: "Реставрация корешка", label: "Реставрация корешка", note: "Научно восстановленная спинка" },
    { value: "Рабочий экземпляр", label: "Рабочий экземпляр", note: "Крепкий блок для исследований" },
  ];

  // Filter & Sort logic (Pure & Instant Client-side)
  const filteredBooks = useMemo(() => {
    return BOOKS_CATALOG.filter((book) => {
      // Epoch filter
      if (selectedEpoch !== "ALL" && book.epoch !== selectedEpoch) {
        return false;
      }
      // Language filter
      if (selectedLanguage !== "Все языки" && book.language !== selectedLanguage) {
        return false;
      }
      // Condition filter
      if (selectedCondition !== "ALL" && book.condition !== selectedCondition) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = book.title.toLowerCase().includes(q);
        const matchesAuthor = book.author.toLowerCase().includes(q);
        const matchesPublisher = book.publisher.toLowerCase().includes(q);
        const matchesProvenance = book.provenance.toLowerCase().includes(q);
        const matchesNotes = book.bibliographerNotes.toLowerCase().includes(q);
        if (!matchesTitle && !matchesAuthor && !matchesPublisher && !matchesProvenance && !matchesNotes) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "rarity") {
        const rarityScore = (r: string) => {
          if (r.includes("R3")) return 4;
          if (r.includes("R2")) return 3;
          if (r.includes("R1")) return 2;
          return 1;
        };
        return rarityScore(b.rarity) - rarityScore(a.rarity);
      }
      if (sortBy === "price-desc") {
        return b.priceRub - a.priceRub;
      }
      if (sortBy === "price-asc") {
        return a.priceRub - b.priceRub;
      }
      if (sortBy === "year-asc") {
        return a.year - b.year; // Oldest first
      }
      if (sortBy === "year-desc") {
        return b.year - a.year; // Newest first
      }
      return 0;
    });
  }, [selectedEpoch, selectedLanguage, selectedCondition, sortBy, searchQuery]);

  // Active filters count
  const activeFiltersCount = 
    (selectedEpoch !== "ALL" ? 1 : 0) +
    (selectedLanguage !== "Все языки" ? 1 : 0) +
    (selectedCondition !== "ALL" ? 1 : 0) +
    (searchQuery.trim() !== "" ? 1 : 0);

  function resetAllFilters() {
    setSelectedEpoch("ALL");
    setSelectedLanguage("Все языки");
    setSelectedCondition("ALL");
    setSearchQuery("");
    setSortBy("rarity");
  }

  return (
    <section id="catalog-section" className="relative scroll-mt-20 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-parchment-300 pb-8 dark:border-ink-800 gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-ochre-700 dark:text-ochre-400 font-sans">
            <BookCheck className="h-4 w-4" />
            <span>Каталогъ рѣдкихъ фолiантовъ</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink-950 dark:text-parchment-50">
            Собрание книжных памятников
          </h2>
          <p className="mt-2 font-serif text-sm text-ink-600 dark:text-ink-300 max-w-2xl leading-relaxed">
            Мгновенная перестройка по эпохам, языкам и библиографической градации сохранности. Каждый экземпляр прошел проверку филиграней, переплета и провенанса.
          </p>
        </div>

        {/* Live Search Input */}
        <div className="w-full md:w-80">
          <label className="text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-400 block mb-1">
            Поиск по названию, автору или провенансу:
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-ink-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Пушкин, инкунабула, Юсупов..."
              className="w-full rounded-sm border border-parchment-300 bg-background pl-9 pr-3 py-2 text-sm font-serif text-ink-900 placeholder:text-ink-400 focus:border-ochre-500 focus:outline-none dark:border-ink-700 dark:text-parchment-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-2.5 text-xs text-ink-400 hover:text-ink-700"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Toggle Button */}
      <div className="lg:hidden mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsMobileFiltersOpen(true)}
          className="flex-1 flex items-center justify-center gap-2 rounded-sm border border-parchment-300 bg-parchment-100 py-3 text-xs font-semibold uppercase tracking-wider text-burgundy-900 shadow-sm dark:border-ink-700 dark:bg-ink-900 dark:text-ochre-300"
        >
          <SlidersHorizontal className="h-4 w-4 text-ochre-600" />
          Фильтры каталога {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </button>

        {activeFiltersCount > 0 && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="flex items-center gap-1.5 rounded-sm border border-parchment-300 px-3 py-3 text-xs font-medium text-ink-600 hover:bg-parchment-200 dark:border-ink-700 dark:text-ink-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сброс
          </button>
        )}
      </div>

      {/* Main Filter & Sort Controls Panel (Desktop & Mobile Drawer) */}
      <div className="mt-8 space-y-6">
        
        {/* Desktop Filters Bar */}
        <div className="hidden lg:block space-y-5 rounded-sm border border-parchment-200 bg-parchment-50/70 p-6 dark:border-ink-800 dark:bg-ink-900/50">
          
          {/* Row 1: Epoch Buttons */}
          <div>
            <span className="text-[11px] font-sans font-semibold uppercase tracking-widest text-ochre-800 dark:text-ochre-300 block mb-2">
              Эпоха издания:
            </span>
            <div className="flex flex-wrap gap-2">
              {epochOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedEpoch(opt.value)}
                  className={`rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    selectedEpoch === opt.value
                      ? "border-burgundy-800 bg-burgundy-800 text-parchment-50 shadow-sm dark:border-ochre-500 dark:bg-ochre-600 dark:text-ink-950"
                      : "border-parchment-300 bg-card text-ink-700 hover:border-ochre-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300"
                  }`}
                >
                  <span className="font-serif">{opt.label}</span>
                  <span className="ml-1.5 text-[10px] opacity-75 hidden sm:inline">({opt.period})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Row 2: Condition & Language in 2 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-parchment-200 dark:border-ink-800">
            
            {/* Condition Filters */}
            <div>
              <span className="text-[11px] font-sans font-semibold uppercase tracking-widest text-ochre-800 dark:text-ochre-300 block mb-2">
                Градация сохранности:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {conditionOptions.map((cond) => (
                  <button
                    key={cond.value}
                    type="button"
                    onClick={() => setSelectedCondition(cond.value)}
                    className={`rounded-sm border px-2.5 py-1 text-xs transition-all ${
                      selectedCondition === cond.value
                        ? "border-ochre-600 bg-ochre-100 font-semibold text-burgundy-900 dark:border-ochre-400 dark:bg-ink-800 dark:text-ochre-200"
                        : "border-parchment-300 bg-card text-ink-700 hover:border-parchment-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300"
                    }`}
                  >
                    {cond.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Language Filters */}
            <div>
              <span className="text-[11px] font-sans font-semibold uppercase tracking-widest text-ochre-800 dark:text-ochre-300 block mb-2">
                Язык текста:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {languageOptions.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLanguage(lang)}
                    className={`rounded-sm border px-2.5 py-1 text-xs transition-all ${
                      selectedLanguage === lang
                        ? "border-ochre-600 bg-ochre-100 font-semibold text-burgundy-900 dark:border-ochre-400 dark:bg-ink-800 dark:text-ochre-200"
                        : "border-parchment-300 bg-card text-ink-700 hover:border-parchment-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Bar with Results Count, Active Tags, and Sorting */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-parchment-200 pb-4 dark:border-ink-800">
          
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm font-semibold text-ink-900 dark:text-parchment-100">
              Найдено фолиантов: <strong className="text-burgundy-900 dark:text-ochre-300">{filteredBooks.length}</strong>
            </span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="hidden sm:inline-flex items-center gap-1 text-xs text-burgundy-800 underline hover:text-burgundy-950 dark:text-ochre-400 ml-2"
              >
                <RotateCcw className="h-3 w-3" />
                Сбросить фильтры
              </button>
            )}
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <label className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400 shrink-0">
              Сортировка:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto rounded-sm border border-parchment-300 bg-background px-3 py-1.5 text-xs font-serif text-ink-900 focus:border-ochre-500 focus:outline-none dark:border-ink-700 dark:text-parchment-100"
            >
              <option value="rarity">По редкости (Музейные раритеты)</option>
              <option value="year-asc">По году: от древнейших (хронология)</option>
              <option value="year-desc">По году: ближе к XX веку</option>
              <option value="price-desc">По цене: сначала высшая оценка</option>
              <option value="price-asc">По цене: доступные лоты</option>
            </select>
          </div>

        </div>

      </div>

      {/* Catalog Grid (Seamless instant transition, no spinners) */}
      <div className="mt-8">
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onSelectBook={onSelectBook}
                onOrderBook={onOrderBook}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-sm border border-dashed border-parchment-400 p-12 text-center dark:border-ink-700">
            <h4 className="font-serif text-lg font-semibold text-ink-800 dark:text-parchment-200">
              По заданным критериям фолиантов не обнаружено
            </h4>
            <p className="mt-1 text-xs text-ink-500 font-serif">
              Попробуйте смягчить параметры фильтра или сбросить поисковый запрос.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 rounded-sm bg-burgundy-800 px-4 py-2 text-xs font-semibold text-parchment-50 hover:bg-burgundy-700 dark:bg-ochre-600 dark:text-ink-950"
            >
              Показать все книги
            </button>
          </div>
        )}
      </div>

      {/* Mobile Filters Drawer / Bottom Sheet */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm lg:hidden">
          <div className="w-full max-h-[85vh] overflow-y-auto rounded-t-lg bg-card p-6 shadow-2xl border-t border-ochre-500/50 dark:bg-ink-950 space-y-6">
            
            <div className="flex items-center justify-between border-b border-parchment-300 pb-3 dark:border-ink-800">
              <span className="font-serif text-lg font-bold text-ink-900 dark:text-parchment-100">
                Фильтры каталога
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="rounded-sm p-1 text-ink-600 dark:text-ink-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Epoch Mobile */}
            <div>
              <span className="text-xs font-sans uppercase font-bold text-ochre-700 dark:text-ochre-300 block mb-2">
                Эпоха:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {epochOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSelectedEpoch(opt.value)}
                    className={`rounded-sm border p-2 text-xs text-left ${
                      selectedEpoch === opt.value
                        ? "border-burgundy-800 bg-burgundy-800 text-parchment-50 dark:border-ochre-500 dark:bg-ochre-600 dark:text-ink-950"
                        : "border-parchment-300 bg-card text-ink-700 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-300"
                    }`}
                  >
                    <div className="font-serif font-semibold">{opt.label}</div>
                    <div className="text-[10px] opacity-75">{opt.period}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Condition Mobile */}
            <div>
              <span className="text-xs font-sans uppercase font-bold text-ochre-700 dark:text-ochre-300 block mb-2">
                Состояние:
              </span>
              <div className="space-y-1.5">
                {conditionOptions.map((cond) => (
                  <button
                    key={cond.value}
                    type="button"
                    onClick={() => setSelectedCondition(cond.value)}
                    className={`w-full rounded-sm border p-2 text-xs text-left ${
                      selectedCondition === cond.value
                        ? "border-ochre-600 bg-ochre-100 font-semibold text-burgundy-900 dark:border-ochre-400 dark:bg-ink-800 dark:text-ochre-200"
                        : "border-parchment-300 bg-card text-ink-700 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-300"
                    }`}
                  >
                    <div>{cond.label}</div>
                    <div className="text-[10px] text-ink-500 dark:text-ink-400">{cond.note}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Language Mobile */}
            <div>
              <span className="text-xs font-sans uppercase font-bold text-ochre-700 dark:text-ochre-300 block mb-2">
                Язык:
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {languageOptions.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLanguage(lang)}
                    className={`rounded-sm border p-2 text-xs text-center ${
                      selectedLanguage === lang
                        ? "border-ochre-600 bg-ochre-100 font-semibold text-burgundy-900 dark:border-ochre-400 dark:bg-ink-800 dark:text-ochre-200"
                        : "border-parchment-300 bg-card text-ink-700 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-300"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={resetAllFilters}
                className="flex-1 rounded-sm border border-parchment-300 py-3 text-xs font-medium text-ink-700 dark:border-ink-700 dark:text-ink-300"
              >
                Сбросить
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="flex-1 rounded-sm bg-burgundy-800 py-3 text-xs font-semibold text-parchment-50 dark:bg-ochre-600 dark:text-ink-950"
              >
                Применить ({filteredBooks.length})
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
