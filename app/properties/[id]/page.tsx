"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { getPropertyById, formatPrice, properties } from "@/lib/properties";
import {
  MapPin, Bed, Bath, Square, ArrowLeft, ChevronLeft, ChevronRight,
  X, Check, Shield, Award, TrendingUp, Bitcoin, Copy, Upload,
  CheckCircle, Loader2, AlertCircle,
} from "lucide-react";
import { notFound } from "next/navigation";

const BASE_URL = "https://tradelocker-backend-updated.onrender.com";

// ✅ copy to clipboard helper
const copyToClipboard = (text: string, setCopied: (v: boolean) => void) => {
  navigator.clipboard.writeText(text);
  setCopied(true);
  setTimeout(() => setCopied(false), 2000);
};

// ✅ steps for the buy flow
type Step = "info" | "payment" | "upload" | "success";

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const property = getPropertyById(id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [showGallery, setShowGallery] = useState(false);

  // ✅ modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState<Step>("info");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ form state
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [units, setUnits] = useState(1);
  const [copiedWallet, setCopiedWallet] = useState(false);
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string>("");
  const [uploadLoading, setUploadLoading] = useState(false);

  // ✅ order result from backend
  const [order, setOrder] = useState<{
    orderId: string;
    btcWalletAssigned: string;
    btcAmountDue: number;
    propertyPrice: number;
    status: string;
  } | null>(null);

  if (!property) notFound();

  const totalPrice = property.pricePerUnit * units;

  const similarProperties = properties
    .filter((p) => p.country === property.country && p.id !== property.id)
    .slice(0, 3);

  const nextImage = () => setSelectedImage((prev) => (prev + 1) % property.images.length);
  const prevImage = () => setSelectedImage((prev) => (prev - 1 + property.images.length) % property.images.length);

  const openModal = () => {
    setModalOpen(true);
    setStep("info");
    setError("");
    setBuyerName("");
    setBuyerEmail("");
    setUnits(1);
    setOrder(null);
    setScreenshotFile(null);
    setScreenshotPreview("");
  };

  const closeModal = () => {
    setModalOpen(false);
    setStep("info");
    setError("");
  };

  // ✅ step 1 — submit buyer info, create order
  const handleCreateOrder = async () => {
    if (!buyerName.trim() || !buyerEmail.trim()) {
      setError("Please fill in all fields");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(buyerEmail)) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${BASE_URL}/properties/property-orders/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerName: buyerName.trim(),
          buyerEmail: buyerEmail.trim(),
          propertyId: property.id,
          propertyName: property.name,
          propertyPrice: totalPrice,
          units,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      setOrder(data.order);
      setStep("payment");
    } catch {
      setError("Network error — please try again");
    } finally {
      setLoading(false);
    }
  };

  // ✅ step 2 — handle screenshot file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScreenshotFile(file);
    const reader = new FileReader();
    reader.onload = () => setScreenshotPreview(reader.result as string);
    reader.readAsDataURL(file);
    setStep("upload");
  };

  // ✅ step 3 — upload screenshot
  const handleUploadScreenshot = async () => {
  if (!screenshotFile || !order) return;
  setUploadLoading(true);
  setError("");

  try {
    // ✅ FormData — lets browser set correct multipart Content-Type
    const formData = new FormData();
    formData.append("screenshot", screenshotFile);

    const res = await fetch(
      `${BASE_URL}/properties/property-orders/${order.orderId}/screenshot`,
      {
        method: "PUT",
        body: formData,
        // ✅ do NOT set Content-Type header manually
        // browser automatically adds multipart/form-data with boundary
      }
    );

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Upload failed");
      return;
    }

    setStep("success");
  } catch {
    setError("Upload failed — please try again");
  } finally {
    setUploadLoading(false);
  }
};

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* ✅ Full Screen Gallery Modal */}
      {showGallery && (
        <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center">
          <button onClick={() => setShowGallery(false)} className="absolute top-6 right-6 text-background hover:text-primary transition-colors">
            <X className="h-8 w-8" />
          </button>
          <button onClick={prevImage} className="absolute left-6 text-background hover:text-primary transition-colors">
            <ChevronLeft className="h-12 w-12" />
          </button>
          <button onClick={nextImage} className="absolute right-6 text-background hover:text-primary transition-colors">
            <ChevronRight className="h-12 w-12" />
          </button>
          <div className="relative w-full max-w-5xl aspect-[16/10] mx-4">
            <Image
              src={property.images[selectedImage] || "/placeholder.svg"}
              alt={`${property.name} - Image ${selectedImage + 1}`}
              fill className="object-contain"
            />
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, index) => (
              <button key={index} onClick={() => setSelectedImage(index)}
                className={`w-3 h-3 rounded-full transition-colors ${selectedImage === index ? "bg-primary" : "bg-background/50"}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* ✅ BUY MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)" }}>
          <div className="bg-card border border-border rounded-2xl w-full max-w-md shadow-2xl relative max-h-[90vh] overflow-y-auto">

            {/* modal header */}
            <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card z-10">
              <div className="flex items-center gap-2">
                <Bitcoin className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">
                  {step === "info" && "Purchase Property"}
                  {step === "payment" && "Send Payment"}
                  {step === "upload" && "Upload Proof"}
                  {step === "success" && "Order Submitted"}
                </span>
              </div>
              <button onClick={closeModal} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* ✅ step indicator */}
            {step !== "success" && (
              <div className="flex items-center gap-0 px-6 pt-4 pb-2">
                {["info", "payment", "upload"].map((s, i) => (
                  <div key={s} className="flex items-center flex-1">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors
                      ${step === s ? "bg-primary text-primary-foreground" :
                        ["info", "payment", "upload"].indexOf(step) > i
                          ? "bg-primary/30 text-primary" : "bg-secondary text-muted-foreground"}`}>
                      {["info", "payment", "upload"].indexOf(step) > i
                        ? <Check className="h-3 w-3" /> : i + 1}
                    </div>
                    {i < 2 && (
                      <div className={`flex-1 h-0.5 transition-colors
                        ${["info", "payment", "upload"].indexOf(step) > i ? "bg-primary/40" : "bg-secondary"}`} />
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="p-6">

              {/* ✅ STEP 1 — buyer info */}
              {step === "info" && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{property.name}</h3>
                    <p className="text-sm text-muted-foreground">{property.location}</p>
                  </div>

                  {/* units selector */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Number of Units
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setUnits(Math.max(1, units - 1))}
                        className="w-9 h-9 rounded-lg bg-secondary text-foreground hover:bg-secondary/70 flex items-center justify-center font-bold text-lg transition-colors"
                      >
                        −
                      </button>
                      <span className="text-xl font-bold text-foreground w-8 text-center">{units}</span>
                      <button
                        onClick={() => setUnits(Math.min(property.availableUnits, units + 1))}
                        className="w-9 h-9 rounded-lg bg-secondary text-foreground hover:bg-secondary/70 flex items-center justify-center font-bold text-lg transition-colors"
                      >
                        +
                      </button>
                      <span className="text-sm text-muted-foreground ml-2">
                        × {formatPrice(property.pricePerUnit)} / unit
                      </span>
                    </div>
                  </div>

                  {/* total */}
                  <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Amount</span>
                      <span className="text-xl font-bold text-primary">{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-muted-foreground">Payment Method</span>
                      <span className="text-xs font-medium text-foreground flex items-center gap-1">
                        <Bitcoin className="h-3 w-3 text-orange-400" /> Bitcoin (BTC)
                      </span>
                    </div>
                  </div>

                  {/* buyer details */}
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={buyerName}
                        onChange={e => setBuyerName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={buyerEmail}
                        onChange={e => setBuyerEmail(e.target.value)}
                        className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        We'll use this to track your order — no account needed
                      </p>
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg p-3">
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      {error}
                    </div>
                  )}

                  <Button
                    onClick={handleCreateOrder}
                    disabled={loading}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    size="lg"
                  >
                    {loading ? (
                      <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Processing...</>
                    ) : (
                      "Continue to Payment"
                    )}
                  </Button>
                </div>
              )}

              {/* ✅ STEP 2 — payment / BTC wallet */}
              {step === "payment" && order && (
                <div className="space-y-5">
                  <div className="bg-orange-400/10 border border-orange-400/20 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Bitcoin className="h-5 w-5 text-orange-400" />
                      <span className="font-semibold text-foreground">Send Bitcoin Payment</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Send exactly the amount below to the BTC address. After sending, upload your payment screenshot.
                    </p>
                  </div>

                  {/* BTC amount */}
                  <div className="bg-secondary rounded-xl p-4">
                    <p className="text-xs text-muted-foreground mb-1">Amount to Send (BTC)</p>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-2xl font-bold text-foreground font-mono">
                        {order.btcAmountDue > 0 ? order.btcAmountDue.toFixed(8) : "See USD below"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      ≈ {formatPrice(order.propertyPrice)} USD
                    </p>
                  </div>

                  {/* BTC wallet address */}
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Send to this BTC Address</p>
                    <div className="bg-secondary border border-border rounded-xl p-4">
                      <p className="text-xs font-mono text-foreground break-all mb-3 leading-relaxed">
                        {order.btcWalletAssigned}
                      </p>
                      <button
                        onClick={() => copyToClipboard(order.btcWalletAssigned, setCopiedWallet)}
                        className={`flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors w-full justify-center
                          ${copiedWallet
                            ? "bg-green-400/20 text-green-400 border border-green-400/30"
                            : "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20"
                          }`}
                      >
                        {copiedWallet ? (
                          <><CheckCircle className="h-3.5 w-3.5" /> Copied!</>
                        ) : (
                          <><Copy className="h-3.5 w-3.5" /> Copy Address</>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* order id */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground bg-secondary/50 rounded-lg p-3">
                    <span>Order ID</span>
                    <span className="font-mono font-medium text-foreground">{order.orderId}</span>
                  </div>

                  <div className="bg-yellow-400/10 border border-yellow-400/20 rounded-lg p-3">
                    <p className="text-xs text-yellow-400 font-medium mb-1">⚠️ Important</p>
                    <p className="text-xs text-muted-foreground">
                      Send only Bitcoin (BTC) to this address. Sending any other cryptocurrency will result in permanent loss.
                    </p>
                  </div>

                  {/* upload screenshot button */}
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">
                      After sending, upload payment screenshot
                    </p>
                    <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-6 cursor-pointer transition-colors bg-secondary/30 hover:bg-primary/5">
                      <Upload className="h-8 w-8 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">Click to upload screenshot</span>
                      <span className="text-xs text-muted-foreground">PNG, JPG, WEBP supported</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* ✅ STEP 3 — confirm upload */}
              {step === "upload" && screenshotPreview && (
                <div className="space-y-5">
                  <p className="text-sm text-muted-foreground">
                    Review your screenshot then confirm submission.
                  </p>

                  {/* screenshot preview */}
                  <div className="relative rounded-xl overflow-hidden border border-border aspect-video">
                    <Image
                      src={screenshotPreview}
                      alt="Payment screenshot"
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div className="bg-secondary rounded-lg p-3 text-xs text-muted-foreground">
                    <div className="flex justify-between mb-1">
                      <span>Order ID</span>
                      <span className="font-mono text-foreground">{order?.orderId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Amount</span>
                      <span className="font-medium text-foreground">{formatPrice(totalPrice)}</span>
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg p-3">
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      {error}
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setStep("payment")}
                      className="flex-1 bg-transparent"
                      disabled={uploadLoading}
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleUploadScreenshot}
                      disabled={uploadLoading}
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      {uploadLoading ? (
                        <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Uploading...</>
                      ) : (
                        "Submit Order"
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {/* ✅ STEP 4 — success */}
              {step === "success" && (
                <div className="text-center space-y-5 py-4">
                  <div className="w-16 h-16 rounded-full bg-green-400/20 flex items-center justify-center mx-auto">
                    <CheckCircle className="h-8 w-8 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Order Submitted!</h3>
                    <p className="text-sm text-muted-foreground">
                      Your payment proof has been received. Our team will verify your transaction within 24 hours.
                    </p>
                  </div>

                  <div className="bg-secondary rounded-xl p-4 text-left space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Order ID</span>
                      <span className="font-mono font-medium text-foreground">{order?.orderId}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Property</span>
                      <span className="font-medium text-foreground line-clamp-1 max-w-[55%] text-right">{property.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Units</span>
                      <span className="font-medium text-foreground">{units}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Email</span>
                      <span className="font-medium text-foreground">{buyerEmail}</span>
                    </div>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 text-xs text-muted-foreground">
                    📧 Save your Order ID <strong className="text-foreground">{order?.orderId}</strong> — you can use it with your email to track your order status.
                  </div>

                  <Button
                    onClick={closeModal}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Done
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* rest of the page unchanged below */}
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/properties" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Properties</span>
          </Link>
        </div>

        {/* Image Gallery */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setShowGallery(true)}>
              <Image src={property.images[0] || "/placeholder.svg"} alt={property.name} fill
                className="object-cover hover:scale-105 transition-transform duration-500" priority />
              <div className="absolute bottom-4 right-4 bg-foreground/80 text-background px-3 py-1.5 rounded-lg text-sm">
                View Gallery
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {property.images.slice(1, 5).map((image, index) => (
                <div key={index} className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                  onClick={() => { setSelectedImage(index + 1); setShowGallery(true); }}>
                  <Image src={image || "/placeholder.svg"} alt={`${property.name} - Image ${index + 2}`}
                    fill className="object-cover hover:scale-105 transition-transform duration-500" />
                  {index === 3 && property.images.length > 5 && (
                    <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                      <span className="text-background text-lg font-semibold">+{property.images.length - 5} more</span>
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
            <div className="lg:col-span-2">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    {property.country}
                  </span>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${property.type === "whole" ? "bg-accent text-accent-foreground" : "bg-secondary text-foreground"}`}>
                    {property.type === "whole" ? "Whole Property" : "Units Available"}
                  </span>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">{property.name}</h1>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span className="text-lg">{property.location}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 p-6 bg-secondary rounded-2xl mb-8">
                <div className="text-center">
                  <Bed className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold text-foreground">{property.bedrooms}</p>
                  <p className="text-sm text-muted-foreground">Bedrooms</p>
                </div>
                <div className="text-center">
                  <Bath className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold text-foreground">{property.bathrooms}</p>
                  <p className="text-sm text-muted-foreground">Bathrooms</p>
                </div>
                <div className="text-center">
                  <Square className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold text-foreground">{property.sqft.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Sq. Ft.</p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">About This Property</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">{property.description}</p>
              </div>

              <div className="mb-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Property Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">Investment Benefits</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { icon: <TrendingUp className="h-6 w-6 text-primary" />, title: "High Returns", desc: "Expected annual appreciation of 15-25%" },
                    { icon: <Shield className="h-6 w-6 text-primary" />, title: "Secure Investment", desc: "Backed by real property assets" },
                    { icon: <Award className="h-6 w-6 text-primary" />, title: "Ownership Certificate", desc: "Official documentation provided" },
                  ].map((b) => (
                    <div key={b.title} className="flex gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">{b.icon}</div>
                      <div>
                        <h3 className="font-semibold text-foreground">{b.title}</h3>
                        <p className="text-sm text-muted-foreground">{b.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ✅ SIDEBAR — purchase card */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-card border border-border rounded-2xl p-6 shadow-lg">
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground">Total Property Value</p>
                  <p className="text-3xl font-bold text-foreground">{formatPrice(property.price)}</p>
                </div>

                <div className="border-t border-border pt-6 mb-6">
                  <p className="text-sm text-muted-foreground">Price Per Unit</p>
                  <p className="text-2xl font-bold text-primary">{formatPrice(property.pricePerUnit)}</p>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Units Available</span>
                    <span className="font-semibold text-foreground">{property.availableUnits} / {property.totalUnits}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div className="bg-primary h-3 rounded-full transition-all"
                      style={{ width: `${(property.availableUnits / property.totalUnits) * 100}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {property.totalUnits - property.availableUnits} units already sold
                  </p>
                </div>

                <div className="bg-secondary p-4 rounded-xl mb-6">
                  <p className="text-sm font-medium text-foreground mb-2">Purchase Options</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Buy individual units from {formatPrice(property.pricePerUnit)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Pay via Bitcoin (BTC)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bitcoin className="h-4 w-4 text-orange-400" />
                      <span className="text-sm text-muted-foreground">BTC address assigned at checkout</span>
                    </div>
                  </div>
                </div>

                {/* ✅ Buy button — opens modal */}
                <Button
                  onClick={openModal}
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base mb-4"
                >
                  <Bitcoin className="mr-2 h-5 w-5" />
                  Buy with Bitcoin
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Secure payment via Bitcoin • No account required
                </p>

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
                      <Image src={p.images[0] || "/placeholder.svg"} alt={p.name} fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">{p.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">{p.location}</p>
                      <p className="text-lg font-bold text-primary mt-2">{formatPrice(p.pricePerUnit)}/unit</p>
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