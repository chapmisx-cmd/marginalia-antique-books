"use client";

import React, { useState } from "react";
import { BookItem, BookPhotoAngle } from "@/data/books";
import Image from "next/image";
import { X, CheckCircle2, AlertTriangle, ArrowRight, Compass, FileText } from "lucide-react";

interface BookModalProps {
  book: BookItem | null;
  isOpen: boolean;
  onClose: () => void;
  onOrder: (book: BookItem) => void;
}

export function BookModal({ book, isOpen, onClose, onOrder }: BookModalProps) {
  const [activeAngleKey, setActiveAngleKey] = useState<"overview" | "spine" | "titlePage" | "flyleaf" | "defects">("overview");

  if (!isOpen || !book) return null;

  const currentPhoto: BookPhotoAngle = book.photos[activeAngleKey];

  const angleButtons: Array<{
    key: "overview" | "spine" | "titlePage" | "flyleaf" | "defects";
    label: string;
    sublabel: string;
  }> = [
    { key: "overview", label: "1. Общий вид", sublabel: "Экстерьер переплета" },
    { key: "spine", label: "2. Корешок", sublabel: "Бинты и золочение" },
    { key: "titlePage", label: "3. Титульный лист", sublabel: "Шрифты и гравюра" },
    { key: "flyleaf", label: "4. Форзац", sublabel: "Бумага и дублюра" },
    { key: "defects", label: "5. Дефекты крупно", sublabel: book.hasDefects ? "Следы времени" : "Без дефектов" },
  ];

  const formattedPrice = new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(book.priceRub);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative my-auto w-full max-w-5xl overflow-hidden rounded-sm border border-ochre-400/50 bg-[#FAF7EE] text-[#1A1615] shadow-2xl dark:border-ink-700 dark:bg-[#181412] dark:text-[#EFE9DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-parchment-300 bg-parchment-100/90 px-6 py-3.5 dark:border-ink-800 dark:bg-ink-900">
          <div className="flex items-center gap-2">
            <span className="font-display text-xs uppercase tracking-widest text-burgundy-900 dark:text-ochre-300">
              Библиографический формуляр лота • № {book.id.slice(0, 8).toUpperCase()}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-1 text-ink-600 transition-colors hover:bg-parchment-200 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800 dark:hover:text-parchment-100"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal content body */}
        <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Main Titles */}
          <div className="border-b border-parchment-200 pb-5 dark:border-ink-800">
            <div className="flex flex-wrap items-center gap-2 text-xs font-sans uppercase tracking-widest text-ochre-700 dark:text-ochre-400">
              <span>{book.author}</span>
              <span>•</span>
              <span>{book.centuryLabel}</span>
              <span>•</span>
              <span className="font-semibold text-burgundy-800 dark:text-ochre-300">{book.rarity}</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-ink-900 dark:text-parchment-50">
              {book.title}
            </h2>
            {book.originalTitle && (
              <p className="mt-1 font-serif text-sm italic text-ink-600 dark:text-ink-400">
                {book.originalTitle}
              </p>
            )}
          </div>

          {/* 5-Angle Photograph Gallery Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-base font-semibold tracking-wide text-ink-900 dark:text-parchment-100">
                Фотографическая экспертиза (5 обязательных ракурсов)
              </h3>
              <span className="text-xs text-ink-500 font-sans">
                Ракурс: <strong className="text-burgundy-800 dark:text-ochre-400">{currentPhoto.name}</strong>
              </span>
            </div>

            {/* Angle Selector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
              {angleButtons.map((angle) => {
                const isActive = activeAngleKey === angle.key;
                return (
                  <button
                    key={angle.key}
                    type="button"
                    onClick={() => setActiveAngleKey(angle.key)}
                    className={`flex flex-col items-start rounded-sm border p-2 text-left transition-all ${
                      isActive
                        ? "border-ochre-600 bg-ochre-100/70 text-burgundy-900 shadow-sm dark:border-ochre-400 dark:bg-ink-800 dark:text-ochre-200"
                        : "border-parchment-200 bg-parchment-50/50 text-ink-700 hover:border-parchment-300 hover:bg-parchment-100 dark:border-ink-800 dark:bg-ink-900/50 dark:text-ink-400"
                    }`}
                  >
                    <span className="font-serif text-xs font-semibold">{angle.label}</span>
                    <span className="text-[10px] text-ink-500 dark:text-ink-400">{angle.sublabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Photograph Viewer */}
            <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden rounded-sm border border-parchment-300 bg-ink-950 dark:border-ink-800">
              <Image
                src={currentPhoto.url}
                alt={currentPhoto.name}
                width={1200}
                height={700}
                unoptimized
                className="h-full w-full object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 sm:p-5">
                <p className="font-serif text-sm font-medium text-parchment-100">
                  {currentPhoto.description}
                </p>
                {activeAngleKey === "defects" && (
                  <div className="mt-1.5 flex items-center gap-2">
                    {book.hasDefects ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Выявлены естественные следы бытования (см. подробный отчет ниже)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Дефектов не выявлено. Экземпляр исключительной коллекционной сохранности.
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bibliographic Passport Grid */}
          <div className="space-y-4">
            <h3 className="border-b border-parchment-200 pb-2 font-serif text-base font-semibold text-ink-900 dark:border-ink-800 dark:text-parchment-100">
              Библиографический паспорт издания
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              <div className="space-y-3 rounded-sm bg-parchment-50 p-4 dark:bg-ink-900/60 border border-parchment-200 dark:border-ink-800">
                <div>
                  <span className="text-ink-500 uppercase tracking-wider block text-[10px]">Год издания:</span>
                  <span className="font-serif text-sm font-semibold text-ink-900 dark:text-parchment-100">
                    {book.year} г. ({book.centuryLabel})
                  </span>
                </div>
                <div>
                  <span className="text-ink-500 uppercase tracking-wider block text-[10px]">Издатель / Типография:</span>
                  <span className="font-serif text-sm text-ink-900 dark:text-parchment-100">
                    {book.publisher}
                  </span>
                </div>
                <div>
                  <span className="text-ink-500 uppercase tracking-wider block text-[10px]">Формат и объем:</span>
                  <span className="font-serif text-sm text-ink-900 dark:text-parchment-100">
                    {book.format} • {book.pages}
                  </span>
                </div>
                <div>
                  <span className="text-ink-500 uppercase tracking-wider block text-[10px]">Язык текста:</span>
                  <span className="font-serif text-sm text-ink-900 dark:text-parchment-100">
                    {book.language}
                  </span>
                </div>
              </div>

              <div className="space-y-3 rounded-sm bg-parchment-50 p-4 dark:bg-ink-900/60 border border-parchment-200 dark:border-ink-800">
                <div>
                  <span className="text-ink-500 uppercase tracking-wider block text-[10px]">Переплёт:</span>
                  <span className="font-serif text-sm font-medium text-ink-900 dark:text-parchment-100">
                    {book.binding}
                  </span>
                </div>
                <div>
                  <span className="text-ink-500 uppercase tracking-wider block text-[10px]">Экслибрисы и владельческие пометы:</span>
                  <span className="font-serif text-sm text-ink-900 dark:text-parchment-100">
                    {book.exlibris}
                  </span>
                </div>
                <div>
                  <span className="text-ink-500 uppercase tracking-wider block text-[10px]">Состояние экземпляра:</span>
                  <span className="font-serif text-sm font-semibold text-burgundy-900 dark:text-ochre-300">
                    {book.condition}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Provenance Story (Бытование книги) */}
          <div className="rounded-sm border border-ochre-400/40 bg-parchment-100/60 p-4 sm:p-5 dark:border-ochre-900/40 dark:bg-ink-900/40">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ochre-800 dark:text-ochre-300">
              <Compass className="h-4 w-4" />
              <span>Провенанс (История бытования)</span>
            </div>
            <p className="mt-2 font-serif text-sm leading-relaxed text-ink-800 dark:text-parchment-200">
              {book.provenance}
            </p>
          </div>

          {/* Condition & Defect Report */}
          <div className="rounded-sm border border-parchment-300 bg-card p-4 sm:p-5 dark:border-ink-800 dark:bg-ink-900">
            <span className="text-[11px] font-sans uppercase tracking-wider text-ink-500 dark:text-ink-400">
              Физическое состояние и дефектоскопия:
            </span>
            <p className="mt-1 font-serif text-sm leading-relaxed text-ink-800 dark:text-parchment-200">
              {book.defectReport}
            </p>
          </div>

          {/* Dedicated Block: «Примечания библиографа» */}
          <div className="relative overflow-hidden rounded-sm border-l-4 border-burgundy-800 bg-parchment-100 p-5 dark:border-ochre-500 dark:bg-ink-900/80">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-burgundy-800 dark:text-ochre-400" />
              <h4 className="font-serif text-base font-bold text-burgundy-950 dark:text-ochre-200">
                Примечания библиографа лавки «Маргиналия»
              </h4>
            </div>
            <p className="mt-2 font-serif text-sm leading-relaxed text-ink-900 dark:text-parchment-100">
              {book.bibliographerNotes}
            </p>
          </div>

          {/* Order CTA Banner */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-parchment-300 pt-6 dark:border-ink-800">
            <div>
              <span className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400 block">
                Аукционная оценка лота:
              </span>
              <span className="font-serif text-3xl font-bold text-burgundy-900 dark:text-ochre-300">
                {formattedPrice}
              </span>
              <span className="text-[11px] block text-ink-500 dark:text-ink-400">
                Включая полную страховку и персональную доставку
              </span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none rounded-sm border border-parchment-300 px-4 py-3 text-xs font-medium text-ink-700 hover:bg-parchment-200 dark:border-ink-700 dark:text-parchment-200"
              >
                Вернуться к каталогу
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOrder(book);
                }}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-sm bg-burgundy-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-parchment-50 shadow-md transition-all hover:bg-burgundy-700 dark:bg-ochre-600 dark:text-ink-950 dark:hover:bg-ochre-500"
              >
                Запросить приобретение
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
