"use client";

import React, { useState } from "react";
import { ARTICLES_DATA, ArticleItem } from "@/data/articles";
import { ArticleModal } from "./article-modal";
import { Clock, ArrowRight, PenTool } from "lucide-react";

export function ArticlesView() {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  return (
    <section id="notes-section" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-parchment-300 dark:border-ink-800">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-parchment-300 pb-6 dark:border-ink-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-ochre-700 dark:text-ochre-400 font-semibold">
            <PenTool className="h-4 w-4" />
            <span>Блогъ и архивныя изслѣдованiя</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink-950 dark:text-parchment-50">
            Заметки библиофила
          </h2>
        </div>
        <p className="font-serif text-xs text-ink-600 dark:text-ink-400 max-w-md italic">
          Честные эссе о книжных экспертизах, анатомии переплетов, геральдике экслибрисов и законах антикварного рынка без рекламной шелухи.
        </p>
      </div>

      {/* Articles Grid (4 Articles) */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {ARTICLES_DATA.map((article) => (
          <article
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="group cursor-pointer flex flex-col justify-between rounded-sm border border-parchment-300/80 bg-card p-6 sm:p-7 shadow-book transition-all duration-300 hover:-translate-y-1 hover:border-ochre-500 hover:shadow-book-hover dark:border-ink-800 dark:bg-ink-900"
          >
            <div>
              {/* Category & Read Time */}
              <div className="flex items-center justify-between text-xs font-sans text-ink-500 dark:text-ink-400 pb-3 border-b border-parchment-200 dark:border-ink-800">
                <span className="font-semibold uppercase tracking-wider text-ochre-700 dark:text-ochre-400">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {article.readTime}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="mt-4 font-serif text-xl sm:text-2xl font-bold text-ink-950 transition-colors group-hover:text-burgundy-900 dark:text-parchment-50 dark:group-hover:text-ochre-300 leading-snug">
                {article.title}
              </h3>

              <p className="mt-2.5 font-serif text-xs sm:text-sm text-ink-600 dark:text-ink-300 italic line-clamp-2 leading-relaxed">
                {article.subtitle}
              </p>

              {/* Lead preview */}
              <p className="mt-4 font-serif text-xs sm:text-sm text-ink-700 dark:text-ink-300 line-clamp-3 leading-relaxed">
                {article.lead}
              </p>
            </div>

            {/* Read CTA */}
            <div className="mt-6 flex items-center justify-between border-t border-parchment-200 pt-4 dark:border-ink-800">
              <span className="text-xs font-serif italic text-ink-500 dark:text-ink-400">
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-wider text-burgundy-800 group-hover:translate-x-1 transition-transform dark:text-ochre-400">
                Читать очерк
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        isOpen={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
      />

    </section>
  );
}
