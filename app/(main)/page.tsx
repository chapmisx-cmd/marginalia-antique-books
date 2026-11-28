"use client";

import React, { useState } from "react";
import { BookItem } from "@/data/books";
import { MarginaliaHeader } from "@/components/marginalia/marginalia-header";
import { HeroSection } from "@/components/marginalia/hero-section";
import { FeaturedLots } from "@/components/marginalia/featured-lots";
import { CatalogView } from "@/components/marginalia/catalog-view";
import { ArticlesView } from "@/components/marginalia/articles-view";
import { MarginaliaFooter } from "@/components/marginalia/marginalia-footer";
import { BookModal } from "@/components/marginalia/book-modal";
import { OrderModal } from "@/components/marginalia/order-modal";
import { TextureBackdrop } from "@/components/marginalia/texture-backdrop";

export default function MarginaliaPage() {
  const [selectedBookForDossier, setSelectedBookForDossier] = useState<BookItem | null>(null);
  const [selectedBookForOrder, setSelectedBookForOrder] = useState<BookItem | null>(null);
  const [isGeneralOrderOpen, setIsGeneralOrderOpen] = useState(false);

  function handleSelectBook(book: BookItem) {
    setSelectedBookForDossier(book);
  }

  function handleOrderBook(book: BookItem) {
    setSelectedBookForOrder(book);
  }

  function handleOpenGeneralConsultation() {
    setSelectedBookForOrder(null);
    setIsGeneralOrderOpen(true);
  }

  function scrollToCatalog() {
    const el = document.getElementById("catalog-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Procedural antique paper texture and watermarks */}
      <TextureBackdrop showDeckleEdge />

      {/* Header */}
      <MarginaliaHeader onOpenOrder={handleOpenGeneralConsultation} />

      <main className="relative z-10 flex-1 flex flex-col">
        {/* Hero Section */}
        <HeroSection
          onExploreCatalog={scrollToCatalog}
          onOpenConsultation={handleOpenGeneralConsultation}
        />

        {/* 3 Featured Lots Section */}
        <div id="featured-section" className="scroll-mt-20">
          <FeaturedLots
            onSelectBook={handleSelectBook}
            onOrderBook={handleOrderBook}
          />
        </div>

        {/* Catalog Section with Instant Filters */}
        <CatalogView
          onSelectBook={handleSelectBook}
          onOrderBook={handleOrderBook}
        />

        {/* Bibliophile Notes / Blog Section */}
        <ArticlesView />
      </main>

      {/* Footer */}
      <MarginaliaFooter />

      {/* 5-View Book Inspection Modal */}
      <BookModal
        book={selectedBookForDossier}
        isOpen={Boolean(selectedBookForDossier)}
        onClose={() => setSelectedBookForDossier(null)}
        onOrder={handleOrderBook}
      />

      {/* Insured Order / Consultation Modal */}
      <OrderModal
        book={selectedBookForOrder}
        isOpen={Boolean(selectedBookForOrder) || isGeneralOrderOpen}
        onClose={() => {
          setSelectedBookForOrder(null);
          setIsGeneralOrderOpen(false);
        }}
      />
    </div>
  );
}
