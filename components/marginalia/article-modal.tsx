"use client";

import React from "react";
import { ArticleItem } from "@/data/articles";
import { X, Clock, Calendar, BookOpen } from "lucide-react";

interface ArticleModalProps {
  article: ArticleItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ArticleModal({ article, isOpen, onClose }: ArticleModalProps) {
  if (!isOpen || !article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-sm border border-ochre-400/50 bg-[#FAF7EE] text-[#1A1615] shadow-2xl dark:border-ink-700 dark:bg-[#181412] dark:text-[#EFE9DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-parchment-300 bg-parchment-100/90 px-6 py-4 dark:border-ink-800 dark:bg-ink-900">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-burgundy-800 dark:text-ochre-400" />
            <span className="font-display text-xs uppercase tracking-widest text-burgundy-950 dark:text-ochre-200">
              Заметки библиофила • {article.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-1 text-ink-600 transition-colors hover:bg-parchment-200 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Article Body */}
        <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-10 space-y-8">
          
          {/* Metadata */}
          <div className="border-b border-parchment-200 pb-6 dark:border-ink-800 space-y-3">
            <div className="flex flex-wrap items-center gap-4 text-xs font-sans text-ink-500 dark:text-ink-400">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {article.date}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime}
              </span>
              <span>•</span>
              <span className="font-medium text-burgundy-800 dark:text-ochre-300">
                {article.author} ({article.authorRole})
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-ink-950 dark:text-parchment-50 leading-tight">
              {article.title}
            </h1>

            <p className="font-serif text-base italic text-ink-700 dark:text-ink-300 leading-relaxed">
              {article.subtitle}
            </p>
          </div>

          {/* Lead Paragraph with Drop Cap */}
          <div className="relative rounded-sm bg-parchment-50 p-6 border-l-4 border-ochre-500 dark:bg-ink-900/50">
            <p className="font-serif text-base sm:text-lg leading-relaxed text-ink-900 dark:text-parchment-100">
              {article.lead}
            </p>
          </div>

          {/* Structured Content Sections with Marginalia and Quotes */}
          <div className="space-y-8">
            {article.content.map((section, idx) => (
              <div key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-ochre-300 pt-2">
                    {section.heading}
                  </h2>
                )}

                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="font-serif text-base leading-relaxed text-ink-800 dark:text-parchment-200">
                    {p}
                  </p>
                ))}

                {section.marginalia && (
                  <aside className="my-4 rounded-sm border-l-2 border-ochre-600 bg-ochre-50/50 p-4 font-serif text-sm italic text-burgundy-900 dark:bg-ink-900/80 dark:border-ochre-400 dark:text-ochre-200">
                    {section.marginalia}
                  </aside>
                )}

                {section.quote && (
                  <blockquote className="my-6 border-y border-parchment-300 py-4 text-center font-serif text-lg italic text-ink-900 dark:border-ink-800 dark:text-parchment-100">
                    «{section.quote}»
                  </blockquote>
                )}
              </div>
            ))}
          </div>

          {/* Signoff */}
          <div className="border-t border-parchment-300 pt-6 dark:border-ink-800 flex items-center justify-between text-xs font-serif italic text-ink-600 dark:text-ink-400">
            <span>Материал подготовлен архивной службой лавки «Маргиналия»</span>
            <button
              type="button"
              onClick={onClose}
              className="not-italic font-sans font-semibold text-burgundy-800 hover:underline dark:text-ochre-400"
            >
              Закрыть заметку
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
