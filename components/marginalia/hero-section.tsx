"use client";

import React from "react";
import { Compass, BookMarked } from "lucide-react";

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onOpenConsultation: () => void;
}

export function HeroSection({ onExploreCatalog, onOpenConsultation }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 border-b border-parchment-300 dark:border-ink-800">
      
      {/* Background Decorative Frame */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Cultural Institution Monogram & Top Seal */}
        <div className="inline-flex items-center gap-2 rounded-full border border-ochre-400/40 bg-parchment-100/80 px-4 py-1.5 text-xs font-serif tracking-widest text-burgundy-900 shadow-sm backdrop-blur-sm dark:border-ochre-500/30 dark:bg-ink-900/80 dark:text-ochre-300 mb-6">
          <span className="font-display font-semibold">АНТИКВАРНАЯ КНИЖНАЯ ЛАВКА</span>
          <span>•</span>
          <span>САНКТ-ПЕТЕРБУРГЪ</span>
          <span>•</span>
          <span className="font-mono text-[10px] text-ochre-700 dark:text-ochre-400">EST. 2026</span>
        </div>

        {/* Breathing Grand Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink-950 dark:text-parchment-50 max-w-4xl mx-auto leading-[1.08]">
          Книги, которые переживут <span className="italic font-normal text-burgundy-900 dark:text-ochre-300">нас обоих</span>
        </h1>

        {/* Tactile Old Paper Texture Showcase Card (Not cheap clipart!) */}
        <div className="mt-8 max-w-3xl mx-auto relative rounded-sm p-6 sm:p-8 border border-parchment-400/80 bg-parchment-100/90 shadow-2xl dark:border-ink-700 dark:bg-ink-900/90 deckle-border text-left overflow-hidden">
          
          {/* Subtle Gilt Corner Ornaments */}
          <div className="absolute top-2 left-2 text-ochre-600/40 dark:text-ochre-400/30 font-serif text-xs select-none">❧</div>
          <div className="absolute top-2 right-2 text-ochre-600/40 dark:text-ochre-400/30 font-serif text-xs select-none">☙</div>
          <div className="absolute bottom-2 left-2 text-ochre-600/40 dark:text-ochre-400/30 font-serif text-xs select-none">❧</div>
          <div className="absolute bottom-2 right-2 text-ochre-600/40 dark:text-ochre-400/30 font-serif text-xs select-none">☙</div>

          {/* Authentic Laid Paper Watermark */}
          <div className="absolute right-4 bottom-4 select-none pointer-events-none font-serif text-xs italic tracking-widest text-ink-900/10 dark:text-parchment-100/10">
            Papier de Hollande • Filigrane vérifié
          </div>

          <p className="font-serif text-base sm:text-lg leading-relaxed text-ink-800 dark:text-parchment-200">
            <span className="drop-cap">М</span>ы не торгуем «предметами интерьера» и не заворачиваем старые книги в подарочный глянец. «Маргиналия» — культурный объект, где собираются подлинные памятники мысли: инкунабулы XV века, прижизненные издания Золотого века и книги Серебряного века с нестертыми следами владельцев.
          </p>
          
          <div className="mt-4 pt-4 border-t border-parchment-300 dark:border-ink-800 flex flex-wrap items-center justify-between gap-4 text-xs font-serif italic text-ink-600 dark:text-ink-400">
            <span>«Здесь говорят о филигранях, переплетах Шнеля и честном провенансе».</span>
            <span className="not-italic font-sans text-[11px] font-semibold text-ochre-700 dark:text-ochre-400 uppercase tracking-widest">
              Литейный проспект, Санкт-Петербург
            </span>
          </div>

        </div>

        {/* Direct Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreCatalog}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-burgundy-800 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-parchment-50 shadow-md transition-all hover:bg-burgundy-700 active:scale-[0.98] dark:bg-ochre-600 dark:text-ink-950 dark:hover:bg-ochre-500"
          >
            <BookMarked className="h-4 w-4" />
            Перейти к каталогу фолиантов
          </button>
          
          <button
            type="button"
            onClick={onOpenConsultation}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-parchment-400 bg-parchment-50 px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-ink-900 transition-all hover:border-ochre-500 hover:bg-parchment-100 dark:border-ink-700 dark:bg-ink-800 dark:text-parchment-100 dark:hover:bg-ink-700"
          >
            <Compass className="h-4 w-4 text-ochre-600" />
            Запись на осмотр в особняке
          </button>
        </div>

        {/* 3 Pillars Summary Bar */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-left border-t border-parchment-200 pt-8 dark:border-ink-800">
          <div className="space-y-1">
            <span className="font-serif text-sm font-bold text-burgundy-900 dark:text-ochre-300 block">
              I. Провенанс без белых пятен
            </span>
            <p className="font-serif text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Каждый том имеет прослеживаемую историю: от дворянских усадеб Юсуповых и Строгановых до собраний пушкинистов XX века.
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-serif text-sm font-bold text-burgundy-900 dark:text-ochre-300 block">
              II. Физическая дефектоскопия
            </span>
            <p className="font-serif text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Пять обязательных фотографических ракурсов каждого лота. Честная фиксация фоксинга, реставраций и сохранности блока.
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-serif text-sm font-bold text-burgundy-900 dark:text-ochre-300 block">
              III. Спецсвязь и страхование
            </span>
            <p className="font-serif text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
              Никаких посылок без присмотра. Доставка ценных изданий только бронированным курьером со 100% объявленной стоимостью.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
