"use client";

import React from "react";
import Image from "next/image";
import { BookItem } from "@/data/books";
import { Eye, Award, Calendar, BookOpen } from "lucide-react";

interface BookCardProps {
  book: BookItem;
  onSelectBook: (book: BookItem) => void;
  onOrderBook: (book: BookItem) => void;
}

export function BookCard({ book, onSelectBook, onOrderBook }: BookCardProps) {
  // Format price
  const formattedPrice = new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(book.priceRub);

  // Condition styling map
  const conditionColorMap: Record<string, string> = {
    Коллекционное: "border-ochre-500/50 text-ochre-700 bg-ochre-50/80 dark:bg-ochre-950/40 dark:text-ochre-300",
    "С незначительными утратами": "border-amber-600/50 text-amber-800 bg-amber-50/80 dark:bg-amber-950/40 dark:text-amber-300",
    "Реставрация корешка": "border-burgundy-500/50 text-burgundy-800 bg-burgundy-50/80 dark:bg-burgundy-950/40 dark:text-burgundy-300",
    "Рабочий экземпляр": "border-ink-400/50 text-ink-700 bg-ink-50/80 dark:bg-ink-900/60 dark:text-ink-300",
  };

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-parchment-300/80 bg-card p-5 shadow-book transition-all duration-300 hover:-translate-y-1 hover:border-ochre-400 hover:shadow-book-hover dark:border-ink-700 dark:bg-ink-900/90">
      {/* Top Header: Century & Rarity */}
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-parchment-200 pb-3 dark:border-ink-800">
          <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-burgundy-800 dark:text-ochre-300">
            <Calendar className="h-3.5 w-3.5 opacity-80" />
            <span>{book.year} г. • {book.centuryLabel}</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-sm bg-parchment-100 px-2 py-0.5 text-[11px] font-medium tracking-tight text-ink-700 dark:bg-ink-800 dark:text-ochre-200">
            <Award className="h-3 w-3 text-ochre-500" />
            {book.rarity}
          </span>
        </div>

        {/* Book Cover Photo View */}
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
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
          />
          {/* Subtle Gilt Border overlay */}
          <div className="pointer-events-none absolute inset-0 border border-ochre-500/20" />
          
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-sm border border-ochre-300/80 bg-ink-900/90 px-3.5 py-1.5 text-xs font-serif tracking-widest text-parchment-100 shadow-lg">
              <Eye className="h-3.5 w-3.5 text-ochre-400" />
              ИЗУЧИТЬ 5 РАКУРСОВ
            </span>
          </div>

          {/* Condition tag over image */}
          <div className="absolute bottom-2 left-2">
            <span className={`inline-block rounded-sm border px-2 py-0.5 text-[11px] font-sans font-medium backdrop-blur-md ${conditionColorMap[book.condition] || "border-parchment-300 text-ink-800"}`}>
              {book.condition}
            </span>
          </div>
        </div>

        {/* Title, Author & Publisher */}
        <div className="mt-4 space-y-1.5">
          <p className="text-xs font-sans tracking-wide text-ink-500 uppercase dark:text-ink-400">
            {book.author}
          </p>
          <h3 
            onClick={() => onSelectBook(book)}
            className="cursor-pointer font-serif text-lg font-semibold leading-snug text-ink-900 transition-colors group-hover:text-burgundy-800 dark:text-parchment-100 dark:group-hover:text-ochre-300"
          >
            {book.title}
          </h3>
          <p className="text-xs text-ink-600 dark:text-ink-400 font-serif italic line-clamp-1">
            {book.format} • {book.publisher}
          </p>
        </div>

        {/* Provenance extract */}
        <div className="mt-3.5 rounded-sm bg-parchment-100/70 p-2.5 dark:bg-ink-800/60">
          <p className="text-[11px] uppercase tracking-wider font-sans font-semibold text-ochre-700 dark:text-ochre-300">
            Провенанс:
          </p>
          <p className="mt-1 font-serif text-xs leading-relaxed text-ink-700 line-clamp-2 dark:text-ink-300">
            {book.provenance}
          </p>
        </div>
      </div>

      {/* Footer: Price & Actions */}
      <div className="mt-5 border-t border-parchment-200 pt-3.5 dark:border-ink-800">
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-400">
            Стоимость
          </span>
          <span className="font-serif text-xl font-bold tracking-tight text-burgundy-900 dark:text-ochre-300">
            {formattedPrice}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onSelectBook(book)}
            className="flex items-center justify-center gap-1.5 rounded-sm border border-parchment-300 bg-parchment-50 px-3 py-2 text-xs font-medium text-ink-800 transition-colors hover:border-ochre-500 hover:bg-parchment-100 dark:border-ink-700 dark:bg-ink-800 dark:text-parchment-200 dark:hover:bg-ink-700"
          >
            <BookOpen className="h-3.5 w-3.5 text-ochre-600" />
            Досье лота
          </button>
          
          <button
            type="button"
            onClick={() => onOrderBook(book)}
            className="flex items-center justify-center gap-1.5 rounded-sm bg-burgundy-800 px-3 py-2 text-xs font-medium tracking-wide text-parchment-50 shadow-sm transition-all hover:bg-burgundy-700 active:scale-[0.98] dark:bg-ochre-600 dark:text-ink-950 dark:hover:bg-ochre-500"
          >
            Купить лот
          </button>
        </div>
      </div>
    </article>
  );
}
