"use client";

import React, { useState } from "react";
import { BookItem } from "@/data/books";
import { X, ShieldCheck, Truck, Lock, CheckCircle2, Phone, User, MessageSquare } from "lucide-react";

interface OrderModalProps {
  book: BookItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function OrderModal({ book, isOpen, onClose }: OrderModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const code = "MRG-" + Math.floor(100000 + Math.random() * 900000);
    setReceiptNumber(code);
    setIsSubmitted(true);
  }

  function handleReset() {
    setIsSubmitted(false);
    setName("");
    setPhone("");
    setComment("");
    onClose();
  }

  const formattedPrice = book
    ? new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "RUB",
        maximumFractionDigits: 0,
      }).format(book.priceRub)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative my-auto w-full max-w-xl overflow-hidden rounded-sm border border-ochre-400/50 bg-[#FAF7EE] text-[#1A1615] shadow-2xl dark:border-ink-700 dark:bg-[#181412] dark:text-[#EFE9DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-parchment-300 bg-parchment-100/90 px-6 py-4 dark:border-ink-800 dark:bg-ink-900">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-burgundy-800 dark:text-ochre-400" />
            <span className="font-display text-xs uppercase tracking-widest text-burgundy-950 dark:text-ochre-200">
              Запрос приобретения • Один экран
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

        {/* Content */}
        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ochre-100 dark:bg-ink-800 text-ochre-700 dark:text-ochre-300 border border-ochre-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-ink-900 dark:text-parchment-50">
                Заявка зарегистрирована
              </h3>
              <p className="font-sans text-xs uppercase tracking-widest text-ochre-700 dark:text-ochre-400">
                Регистрационный номер: <span className="font-bold">{receiptNumber}</span>
              </p>
              <p className="font-serif text-sm leading-relaxed text-ink-700 dark:text-ink-300 max-w-md mx-auto">
                Библиограф-хранитель лавки свяжется с вами по указанному номеру для согласования времени закрытого просмотра в особняке либо оформления страхового спецдоговора курьерской доставки.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-sm bg-burgundy-800 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment-50 hover:bg-burgundy-700 dark:bg-ochre-600 dark:text-ink-950"
                >
                  Вернуться в лавку
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Selected lot info */}
              {book ? (
                <div className="rounded-sm border border-parchment-300 bg-parchment-50/80 p-3.5 dark:border-ink-800 dark:bg-ink-900/60">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-400 block">
                        Выбранный лот:
                      </span>
                      <h4 className="font-serif text-sm font-semibold text-ink-900 dark:text-parchment-100">
                        {book.title} ({book.year} г.)
                      </h4>
                      <p className="text-xs text-ink-600 dark:text-ink-400 font-serif italic">
                        {book.author} • {book.format}
                      </p>
                    </div>
                    <span className="font-serif text-base font-bold text-burgundy-900 dark:text-ochre-300 shrink-0">
                      {formattedPrice}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="rounded-sm border border-parchment-300 bg-parchment-50/80 p-3.5 dark:border-ink-800 dark:bg-ink-900/60">
                  <span className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-400 block">
                    Индивидуальный запрос:
                  </span>
                  <p className="font-serif text-sm text-ink-900 dark:text-parchment-100">
                    Персональный подбор редких изданий, экспертная оценка и поиск по европейским аукционам.
                  </p>
                </div>
              )}

              {/* MANDATORY PROMINENT WARNING AS REQUESTED */}
              <div className="rounded-sm border-2 border-burgundy-800/80 bg-burgundy-50/90 p-4 dark:border-ochre-500/80 dark:bg-ink-900 shadow-sm">
                <div className="flex items-start gap-3">
                  <Truck className="h-5 w-5 text-burgundy-800 dark:text-ochre-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-serif text-sm font-bold text-burgundy-950 dark:text-ochre-200 uppercase tracking-tight">
                      Условия доставки и передачи памятников культуры:
                    </p>
                    <p className="font-serif text-xs leading-relaxed font-semibold text-burgundy-900 dark:text-parchment-100">
                      «Антикварные книги отправляются только курьером с полной страховкой. Самовывоз — по предварительной записи».
                    </p>
                    <p className="text-[11px] text-ink-600 dark:text-ink-400 font-sans">
                      Мы не передаем фолианты почтовым службам общего пользования во избежание повреждений оригинальных переплетов и бумаги.
                    </p>
                  </div>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-ink-700 dark:text-ink-300 mb-1">
                    Ваше имя и отчество *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-ink-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Граф Сергей Дмитриевич"
                      className="w-full rounded-sm border border-parchment-300 bg-background pl-9 pr-3 py-2.5 text-sm font-serif text-ink-900 placeholder:text-ink-400 focus:border-ochre-500 focus:outline-none dark:border-ink-700 dark:text-parchment-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-ink-700 dark:text-ink-300 mb-1">
                    Контактный телефон *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-ink-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (999) 000-00-00"
                      className="w-full rounded-sm border border-parchment-300 bg-background pl-9 pr-3 py-2.5 text-sm font-serif text-ink-900 placeholder:text-ink-400 focus:border-ochre-500 focus:outline-none dark:border-ink-700 dark:text-parchment-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-ink-700 dark:text-ink-300 mb-1">
                    Комментарий (город, пожелания по осмотру или страховке)
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-ink-400" />
                    <textarea
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Удобное время для звонка, адрес для курьера или желаемая дата визита на Литейный проспект..."
                      className="w-full rounded-sm border border-parchment-300 bg-background pl-9 pr-3 py-2 text-sm font-serif text-ink-900 placeholder:text-ink-400 focus:border-ochre-500 focus:outline-none dark:border-ink-700 dark:text-parchment-100"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-sm bg-burgundy-800 py-3.5 text-xs font-semibold uppercase tracking-widest text-parchment-50 shadow-md transition-all hover:bg-burgundy-700 active:scale-[0.99] dark:bg-ochre-600 dark:text-ink-950 dark:hover:bg-ochre-500"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Подтвердить заказ с полной страховкой
                </button>
                <p className="mt-2 text-center text-[10px] text-ink-500 dark:text-ink-400">
                  Конфиденциальность гарантируется. Данные не передаются третьим лицам.
                </p>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
}
