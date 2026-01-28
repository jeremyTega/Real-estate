"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { getPropertyById, formatPrice, properties } from "@/lib/properties";
import {
  MapPin,
  Bed,
  Bath,
  Square,
  ArrowLeft,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  Shield,
  Award,
  TrendingUp,
} from "lucide-react";
import { notFound } from "next/navigation";

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const property = getPropertyById(id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showGallery, setShowGallery] = useState(false);

  if (!property) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in purchasing units in the ${property.name} property located at ${property.location}. Please provide more information about available units and the purchase process.`,
  );
  const whatsappLink = `https://wa.me/13212360824
?text=${whatsappMessage}`;

  // Get similar properties
  const similarProperties = properties
    .filter((p) => p.country === property.country && p.id !== property.id)
    .slice(0, 3);

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setSelectedImage(
      (prev) => (prev - 1 + property.images.length) % property.images.length,
    );
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Full Screen Gallery Modal */}
      {showGallery && (
        <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center">
          <button
            onClick={() => setShowGallery(false)}
            className="absolute top-6 right-6 text-background hover:text-primary transition-colors"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-6 text-background hover:text-primary transition-colors"
          >
            <ChevronLeft className="h-12 w-12" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-6 text-background hover:text-primary transition-colors"
          >
            <ChevronRight className="h-12 w-12" />
          </button>
          <div className="relative w-full max-w-5xl aspect-[16/10] mx-4">
            <Image
              src={property.images[selectedImage] || "/placeholder.svg"}
              alt={`${property.name} - Image ${selectedImage + 1}`}
              fill
              className="object-contain"
            />
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  selectedImage === index ? "bg-primary" : "bg-background/50"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="pt-20">
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Properties</span>
          </Link>
        </div>

        {/* Image Gallery */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Main Image */}
            <div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setShowGallery(true)}
            >
              <Image
                src={property.images[0] || "/placeholder.svg"}
                alt={property.name}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                priority
              />
              <div className="absolute bottom-4 right-4 bg-foreground/80 text-background px-3 py-1.5 rounded-lg text-sm">
                View Gallery
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 gap-4">
              {property.images.slice(1, 5).map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                  onClick={() => {
                    setSelectedImage(index + 1);
                    setShowGallery(true);
                  }}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${property.name} - Image ${index + 2}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  {index === 3 && property.images.length > 5 && (
                    <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                      <span className="text-background text-lg font-semibold">
                        +{property.images.length - 5} more
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Property Details */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    {property.country}
                  </span>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      property.type === "whole"
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    {property.type === "whole"
                      ? "Whole Property"
                      : "Units Available"}
                  </span>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
                  {property.name}
                </h1>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span className="text-lg">{property.location}</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 p-6 bg-secondary rounded-2xl mb-8">
                <div className="text-center">
                  <Bed className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold text-foreground">
                    {property.bedrooms}
                  </p>
                  <p className="text-sm text-muted-foreground">Bedrooms</p>
                </div>
                <div className="text-center">
                  <Bath className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold text-foreground">
                    {property.bathrooms}
                  </p>
                  <p className="text-sm text-muted-foreground">Bathrooms</p>
                </div>
                <div className="text-center">
                  <Square className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold text-foreground">
                    {property.sqft.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">Sq. Ft.</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  About This Property
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  Property Features
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 p-4 bg-secondary rounded-xl"
                    >
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Investment Benefits */}
              <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                  Investment Benefits
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        High Returns
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Expected annual appreciation of 15-25%
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Secure Investment
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Backed by real property assets
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Ownership Certificate
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Official documentation provided
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Purchase Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-card border border-border rounded-2xl p-6 shadow-lg">
                {/* Price */}
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground">
                    Total Property Value
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {formatPrice(property.price)}
                  </p>
                </div>

                <div className="border-t border-border pt-6 mb-6">
                  <p className="text-sm text-muted-foreground">
                    Price Per Unit
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    {formatPrice(property.pricePerUnit)}
                  </p>
                </div>

                {/* Units Availability */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">
                      Units Available
                    </span>
                    <span className="font-semibold text-foreground">
                      {property.availableUnits} / {property.totalUnits}
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div
                      className="bg-primary h-3 rounded-full transition-all"
                      style={{
                        width: `${(property.availableUnits / property.totalUnits) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {property.totalUnits - property.availableUnits} units
                    already sold
                  </p>
                </div>

                {/* Purchase Type */}
                <div className="bg-secondary p-4 rounded-xl mb-6">
                  <p className="text-sm font-medium text-foreground mb-2">
                    Purchase Options
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        Buy individual units from{" "}
                        {formatPrice(property.pricePerUnit)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        Buy multiple units for larger investment
                      </span>
                    </div>
                    {property.type === "whole" && (
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          Whole property available
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Buy Button */}
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base mb-4"
                >
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Buy Now via WhatsApp
                  </a>
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Click to connect with our investment advisor on WhatsApp
                </p>

                {/* Trust Indicators */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>Secure & Verified Property</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Award className="h-4 w-4 text-primary" />
                    <span>Official Certificate Issued</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-8">
              Similar Properties in {property.country}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {similarProperties.map((p) => (
                <Link key={p.id} href={`/properties/${p.id}`} className="group">
                  <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={p.images[0] || "/placeholder.svg"}
                        alt={p.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {p.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {p.location}
                      </p>
                      <p className="text-lg font-bold text-primary mt-2">
                        {formatPrice(p.pricePerUnit)}/unit
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </main>
  );
}
