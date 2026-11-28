"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, Compass, Menu, X } from "lucide-react";

interface MarginaliaHeaderProps {
  onOpenOrder: () => void;
}

export function MarginaliaHeader({ onOpenOrder }: MarginaliaHeaderProps) {
  const { theme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-parchment-300 bg-parchment-50/95 backdrop-blur-md transition-colors dark:border-ink-800 dark:bg-ink-950/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-ochre-500/70 bg-parchment-200/60 font-display text-xl font-bold text-burgundy-900 transition-colors group-hover:border-ochre-600 dark:border-ochre-400 dark:bg-ink-900 dark:text-ochre-300">
              М
            </div>
            <div>
              <span className="font-display text-lg sm:text-xl font-bold tracking-widest text-ink-950 dark:text-parchment-50 block leading-tight">
                МАРГИНАЛIЯ
              </span>
              <span className="font-serif text-[10px] tracking-wider text-ochre-700 dark:text-ochre-400 uppercase block">
                Антикварная книжная лавка
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7 text-xs font-serif tracking-wider uppercase">
            <a
              href="#catalog-section"
              className="text-ink-800 hover:text-burgundy-900 transition-colors dark:text-parchment-200 dark:hover:text-ochre-300"
            >
              Каталогъ фолиантов
            </a>
            <a
              href="#featured-section"
              className="text-ink-800 hover:text-burgundy-900 transition-colors dark:text-parchment-200 dark:hover:text-ochre-300"
            >
              Избранные лоты
            </a>
            <a
              href="#notes-section"
              className="text-ink-800 hover:text-burgundy-900 transition-colors dark:text-parchment-200 dark:hover:text-ochre-300"
            >
              Заметки библиофила
            </a>
            <a
              href="#manifesto-section"
              className="text-ink-800 hover:text-burgundy-900 transition-colors dark:text-parchment-200 dark:hover:text-ochre-300"
            >
              Правила лавки
            </a>
          </nav>

          {/* Actions: Theme Toggle & Order CTA */}
          <div className="flex items-center space-x-3">
            
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-sm border border-parchment-300 p-2 text-ink-700 transition-colors hover:bg-parchment-200 hover:text-ink-950 dark:border-ink-700 dark:text-parchment-300 dark:hover:bg-ink-800"
              aria-label="Сменить тему оформления"
              title="Переключить режим чтения"
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-ochre-400" /> : <Moon className="h-4 w-4 text-burgundy-900" />}
            </button>

            {/* Inquire / Consultation button */}
            <button
              type="button"
              onClick={onOpenOrder}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-sm bg-burgundy-800 px-4 py-2 text-xs font-serif font-semibold tracking-wider uppercase text-parchment-50 shadow-sm transition-all hover:bg-burgundy-700 dark:bg-ochre-600 dark:text-ink-950 dark:hover:bg-ochre-500"
            >
              <Compass className="h-3.5 w-3.5" />
              Запрос на подбор
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden rounded-sm border border-parchment-300 p-2 text-ink-700 dark:border-ink-700 dark:text-parchment-200"
              aria-label="Открыть меню"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-parchment-300 bg-card p-6 space-y-4 dark:border-ink-800 dark:bg-ink-950">
          <nav className="flex flex-col space-y-3 font-serif text-sm">
            <a
              href="#catalog-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 text-ink-800 dark:text-parchment-200"
            >
              Каталогъ фолиантов
            </a>
            <a
              href="#featured-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 text-ink-800 dark:text-parchment-200"
            >
              Избранные лоты
            </a>
            <a
              href="#notes-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 text-ink-800 dark:text-parchment-200"
            >
              Заметки библиофила
            </a>
            <a
              href="#manifesto-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 text-ink-800 dark:text-parchment-200"
            >
              Правила лавки
            </a>
          </nav>
          
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenOrder();
              }}
              className="w-full rounded-sm bg-burgundy-800 py-3 text-xs font-semibold uppercase tracking-wider text-parchment-50 dark:bg-ochre-600 dark:text-ink-950"
            >
              Запрос на осмотр / подбор
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
