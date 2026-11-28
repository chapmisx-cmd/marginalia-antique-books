"use client";

import React from "react";
import { BookItem, BOOKS_CATALOG } from "@/data/books";
import Image from "next/image";
import { Compass, Eye } from "lucide-react";

interface FeaturedLotsProps {
  onSelectBook: (book: BookItem) => void;
  onOrderBook: (book: BookItem) => void;
}

export function FeaturedLots({ onSelectBook, onOrderBook }: FeaturedLotsProps) {
  // Grab the 3 featured lots
  const featuredBooks = BOOKS_CATALOG.filter((b) => b.isFeatured).slice(0, 3);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-parchment-300 pb-6 dark:border-ink-800 gap-4">
        <div>
          <span className="text-xs font-sans uppercase tracking-widest text-ochre-700 dark:text-ochre-400 block font-semibold">
            ТРИ ИЗБРАННЫХ ЛОТА АУКЦИОННОГО УРОВНЯ
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-ink-950 dark:text-parchment-50">
            Музейные раритеты лавки «Маргиналия»
          </h2>
        </div>
        <p className="font-serif text-xs text-ink-600 dark:text-ink-400 max-w-md italic">
          Исключительные экземпляры с подтвержденным провенансом, сохраненными филигранями и оригинальными владельческими знаками.
        </p>
      </div>

      {/* 3 Featured Cards Grid */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {featuredBooks.map((book, index) => {
          const formattedPrice = new Intl.NumberFormat("ru-RU", {
            style: "currency",
            currency: "RUB",
            maximumFractionDigits: 0,
          }).format(book.priceRub);

          return (
            <div
              key={book.id}
              className="group relative flex flex-col justify-between rounded-sm border border-ochre-400/60 bg-card p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-ochre-500 hover:shadow-2xl dark:border-ink-700 dark:bg-ink-900"
            >
              {/* Corner Number Tag */}
              <div className="absolute top-0 right-0 bg-parchment-200 px-3 py-1 font-display text-xs font-bold text-burgundy-900 border-b border-l border-parchment-300 dark:bg-ink-800 dark:text-ochre-300 dark:border-ink-700">
                ЛОТ № 0{index + 1}
              </div>

              <div>
                {/* Date & Rarity */}
                <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-burgundy-800 dark:text-ochre-300 mb-2">
                  <span>{book.year} ГОДЪ</span>
                  <span>•</span>
                  <span>{book.centuryLabel}</span>
                </div>

                <h3 
                  onClick={() => onSelectBook(book)}
                  className="cursor-pointer font-serif text-xl font-bold leading-tight text-ink-950 transition-colors group-hover:text-burgundy-900 dark:text-parchment-50 dark:group-hover:text-ochre-300"
                >
                  {book.title}
                </h3>
                
                <p className="mt-1 text-xs font-sans tracking-wide text-ink-500 uppercase dark:text-ink-400">
                  {book.author}
                </p>

                {/* Main Photo with 5-view prompt */}
                <div
                  onClick={() => onSelectBook(book)}
                  className="relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-sm border border-parchment-200 bg-ink-950 dark:border-ink-800"
                >
                  <Image
                    src={book.photos.overview.url}
                    alt={book.title}
                    width={800}
                    height={600}
                    unoptimized
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-ochre-300 bg-ink-900/90 px-3 py-1.5 text-xs font-serif text-parchment-100 shadow-md">
                      <Eye className="h-3.5 w-3.5 text-ochre-400" />
                      5 РАКУРСОВ ЭКСПЕРТИЗЫ
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <span className="inline-block rounded-sm bg-black/75 px-2 py-0.5 text-[10px] font-sans font-medium text-ochre-300 backdrop-blur-sm border border-ochre-500/30">
                      {book.rarity}
                    </span>
                  </div>
                </div>

                {/* Binding Specs */}
                <div className="mt-3 text-xs text-ink-600 dark:text-ink-400 font-serif">
                  <span className="font-sans text-[10px] uppercase tracking-wider block text-ink-400">Переплёт и формат:</span>
                  <p className="line-clamp-2">{book.binding} ({book.format})</p>
                </div>

                {/* Provenance Box (Бытование) */}
                <div className="mt-3.5 rounded-sm border border-parchment-300/80 bg-parchment-100/70 p-3.5 dark:border-ink-800 dark:bg-ink-800/60">
                  <div className="flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-widest text-ochre-800 dark:text-ochre-300">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Провенанс (Бытование):</span>
                  </div>
                  <p className="mt-1 font-serif text-xs leading-relaxed text-ink-800 dark:text-ink-200">
                    {book.provenance}
                  </p>
                </div>

                {/* Bibliographer Highlight */}
                <p className="mt-3 font-serif text-xs italic text-burgundy-900 dark:text-ochre-300 line-clamp-2">
                  «{book.bibliographerNotes}»
                </p>
              </div>

              {/* Price & Action */}
              <div className="mt-6 border-t border-parchment-200 pt-4 dark:border-ink-800">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-400">
                    Оценка лота:
                  </span>
                  <span className="font-serif text-2xl font-bold text-burgundy-950 dark:text-ochre-300">
                    {formattedPrice}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectBook(book)}
                    className="flex items-center justify-center gap-1.5 rounded-sm border border-parchment-300 bg-parchment-50 px-3 py-2.5 text-xs font-medium text-ink-800 transition-colors hover:border-ochre-500 hover:bg-parchment-100 dark:border-ink-700 dark:bg-ink-800 dark:text-parchment-200"
                  >
                    Досье и 5 фото
                  </button>
                  <button
                    type="button"
                    onClick={() => onOrderBook(book)}
                    className="flex items-center justify-center gap-1 rounded-sm bg-burgundy-800 px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment-50 shadow-sm transition-all hover:bg-burgundy-700 active:scale-[0.98] dark:bg-ochre-600 dark:text-ink-950 dark:hover:bg-ochre-500"
                  >
                    Купить лот
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
