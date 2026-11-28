"use client";

import React from "react";
import { Truck, MapPin, Phone, Clock } from "lucide-react";

export function MarginaliaFooter() {
  return (
    <footer id="manifesto-section" className="relative border-t-2 border-ochre-500/50 bg-parchment-100/90 text-ink-900 dark:border-ochre-800/50 dark:bg-ink-950 dark:text-parchment-100">
      
      {/* Insured Delivery Banner inside Footer */}
      <div className="border-b border-parchment-300 dark:border-ink-800 bg-burgundy-900 text-parchment-50 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <Truck className="h-6 w-6 text-ochre-400 shrink-0" />
            <div>
              <p className="font-serif text-sm font-bold uppercase tracking-wider text-ochre-300">
                Особый протокол доставки культурных ценностей:
              </p>
              <p className="font-serif text-xs text-parchment-200">
                «Антикварные книги отправляются только курьером с полной страховкой. Самовывоз — по предварительной записи».
              </p>
            </div>
          </div>
          <span className="font-sans text-[11px] uppercase tracking-widest text-ochre-300 border border-ochre-400/40 px-3 py-1 rounded-sm">
            100% Объявленная стоимость
          </span>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Col 1: Monogram & Identity */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold tracking-widest text-burgundy-950 dark:text-ochre-300">
                МАРГИНАЛIЯ
              </span>
            </div>
            <p className="font-serif text-xs text-ochre-800 dark:text-ochre-400 uppercase tracking-widest">
              Антикварный книжный дом • Санкт-Петербург
            </p>
            <p className="font-serif text-sm leading-relaxed text-ink-700 dark:text-parchment-200 max-w-lg">
              Мы не продаем предметы декора и не торгуем сувенирами. Наша миссия — сохранение и научная экспертиза книжных памятников XV–XX веков, передача фолиантов в руки истинных собирателей и музеев.
            </p>
            <div className="pt-2 text-xs font-serif italic text-ink-500 dark:text-ink-400">
              «Книги, которые переживут нас обоих»
            </div>
          </div>

          {/* Col 2: Visitation & Address */}
          <div className="space-y-3 text-xs font-serif">
            <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-burgundy-900 dark:text-ochre-300 block">
              Приемная и кабинет редкостей:
            </span>
            <div className="flex items-start gap-2 text-ink-700 dark:text-parchment-200">
              <MapPin className="h-4 w-4 text-ochre-600 shrink-0 mt-0.5" />
              <span>Санкт-Петербург, Литейный проспект, Особняк графа Ш. (вход со двора)</span>
            </div>
            <div className="flex items-start gap-2 text-ink-700 dark:text-parchment-200">
              <Clock className="h-4 w-4 text-ochre-600 shrink-0 mt-0.5" />
              <span>Вторник — Суббота, 12:00 – 20:00 (по предварительному согласованию пропуска)</span>
            </div>
            <div className="flex items-start gap-2 text-ink-700 dark:text-parchment-200">
              <Phone className="h-4 w-4 text-ochre-600 shrink-0 mt-0.5" />
              <span>+7 (812) 890-18-37</span>
            </div>
          </div>

          {/* Col 3: Sections & Standards */}
          <div className="space-y-3 text-xs font-serif">
            <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-burgundy-900 dark:text-ochre-300 block">
              Библиографический кодекс:
            </span>
            <ul className="space-y-2 text-ink-700 dark:text-parchment-300">
              <li>• Проверка филиграней по Брике и Лихачеву</li>
              <li>• 5 обязательных фотографических ракурсов</li>
              <li>• Честная фиксация лисьих пятен и утрат</li>
              <li>• Запрет на химическую промывку бумаги</li>
              <li>• Обратимая консервация пшеничным крахмалом</li>
            </ul>
          </div>

        </div>

        {/* Bottom Colophon */}
        <div className="mt-12 pt-6 border-t border-parchment-300 dark:border-ink-800 flex flex-col sm:flex-row items-center justify-between text-[11px] font-serif text-ink-500 dark:text-ink-400 gap-3">
          <div>
            © 2026 Антикварная книжная лавка «Маргиналия». Все права на библиографические описания защищены.
          </div>
          <div className="flex gap-4">
            <span>Провенанс проверен</span>
            <span>•</span>
            <span>Страхование спецсвязью</span>
            <span>•</span>
            <span>Санкт-Петербург</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
