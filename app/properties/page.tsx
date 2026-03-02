  "use client";

  import { useState, useMemo } from "react";
  import Image from "next/image";
  import Link from "next/link";
  import { Header } from "@/components/header";
  import { Footer } from "@/components/footer";
  import { Button } from "@/components/ui/button";
  import { properties, formatPrice } from "@/lib/properties";
  import {
    MapPin,
    Bed,
    Bath,
    Square,
    Search,
    Filter,
    Grid3X3,
    List,
    ChevronDown,
  } from "lucide-react";

  const countries = ["All", "USA", "UK", "Canada"];
  const priceRanges = [
    { label: "All Prices", min: 0, max: Infinity },
    { label: "Under $10M", min: 0, max: 10000000 },
    { label: "$10M - $20M", min: 10000000, max: 20000000 },
    { label: "$20M - $30M", min: 20000000, max: 30000000 },
    { label: "Over $30M", min: 30000000, max: Infinity },
  ];

  export default function PropertiesPage() {
    const [selectedCountry, setSelectedCountry] = useState("All");
    const [selectedPriceRange, setSelectedPriceRange] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [showFilters, setShowFilters] = useState(false);

    const filteredProperties = useMemo(() => {
      return properties.filter((property) => {
        const matchesCountry =
          selectedCountry === "All" || property.country === selectedCountry;
        const matchesPrice =
          property.price >= priceRanges[selectedPriceRange].min &&
          property.price <= priceRanges[selectedPriceRange].max;
        const matchesSearch =
          property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCountry && matchesPrice && matchesSearch;
      });
    }, [selectedCountry, selectedPriceRange, searchQuery]);

    return (
      <main className="min-h-screen bg-background">
        <Header />

        {/* Hero Banner */}
        <section className="relative pt-20 pb-16 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              <span className="text-balance">Buy Estate</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl">
              Explore our curated collection of premium properties across the USA,
              UK, and Canada. Each property is available for fractional ownership.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-16 lg:top-20 z-40 bg-background border-b border-border shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              {/* Search */}
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search properties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              {/* Filter Toggle (Mobile) */}
              <Button
                variant="outline"
                className="lg:hidden w-full bg-transparent"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
                <ChevronDown
                  className={`h-4 w-4 ml-auto transition-transform ${showFilters ? "rotate-180" : ""}`}
                />
              </Button>

              {/* Filters Row */}
              <div
                className={`${showFilters ? "flex" : "hidden"} lg:flex flex-col lg:flex-row gap-4 w-full lg:w-auto`}
              >
                {/* Country Filter */}
                <div className="flex gap-2 flex-wrap">
                  {countries.map((country) => (
                    <button
                      key={country}
                      onClick={() => setSelectedCountry(country)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        selectedCountry === country
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {country}
                    </button>
                  ))}
                </div>

                {/* Price Filter */}
                <select
                  value={selectedPriceRange}
                  onChange={(e) => setSelectedPriceRange(Number(e.target.value))}
                  className="px-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  {priceRanges.map((range, index) => (
                    <option key={range.label} value={index}>
                      {range.label}
                    </option>
                  ))}
                </select>

                {/* View Toggle */}
                <div className="flex border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2.5 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}
                  >
                    <Grid3X3 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2.5 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Properties Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Results Count */}
            <p className="text-muted-foreground mb-6">
              Showing {filteredProperties.length} properties
            </p>

            {viewMode === "grid" ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProperties.map((property) => (
                  <Link
                    key={property.id}
                    href={`/properties/${property.id}`}
                    className="group"
                  >
                    <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-shadow">
                      {/* Image */}
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={property.images[0] || "/placeholder.svg"}
                          alt={property.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                            {property.country}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4">
                          <span
                            className={`px-3 py-1 text-xs font-medium rounded-full ${
                              property.type === "whole"
                                ? "bg-accent text-accent-foreground"
                                : "bg-foreground/80 text-background"
                            }`}
                          >
                            {property.type === "whole" ? "Whole Property" : "Units Available"}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                            {property.name}
                          </h3>
                        </div>

                        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                          <MapPin className="h-4 w-4" />
                          <span className="line-clamp-1">{property.location}</span>
                        </div>

                        {/* Features */}
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Bed className="h-4 w-4" />
                            <span>{property.bedrooms}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Bath className="h-4 w-4" />
                            <span>{property.bathrooms}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Square className="h-4 w-4" />
                            <span>{property.sqft.toLocaleString()} sqft</span>
                          </div>
                        </div>

                        {/* Price & Units */}
                        <div className="flex items-end justify-between pt-4 border-t border-border">
                          <div>
                            <p className="text-xs text-muted-foreground">Total Value</p>
                            <p className="text-xl font-bold text-foreground">
                              {formatPrice(property.price)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">Per Unit</p>
                            <p className="text-lg font-semibold text-primary">
                              {formatPrice(property.pricePerUnit)}
                            </p>
                          </div>
                        </div>

                        {/* Availability */}
                        <div className="mt-4">
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>Units Available</span>
                            <span>
                              {property.availableUnits} / {property.totalUnits}
                            </span>
                          </div>
                          <div className="w-full bg-secondary rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all"
                              style={{
                                width: `${(property.availableUnits / property.totalUnits) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredProperties.map((property) => (
                  <Link
                    key={property.id}
                    href={`/properties/${property.id}`}
                    className="group"
                  >
                    <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-shadow flex flex-col md:flex-row">
                      {/* Image */}
                      <div className="relative w-full md:w-80 aspect-[4/3] md:aspect-auto flex-shrink-0">
                        <Image
                          src={property.images[0] || "/placeholder.svg"}
                          alt={property.name}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                            {property.country}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                              {property.name}
                            </h3>
                            <span
                              className={`px-3 py-1 text-xs font-medium rounded-full flex-shrink-0 ${
                                property.type === "whole"
                                  ? "bg-accent text-accent-foreground"
                                  : "bg-foreground/10 text-foreground"
                              }`}
                            >
                              {property.type === "whole" ? "Whole Property" : "Units Available"}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                            <MapPin className="h-4 w-4" />
                            <span>{property.location}</span>
                          </div>

                          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                            {property.description}
                          </p>

                          {/* Features */}
                          <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Bed className="h-4 w-4" />
                              <span>{property.bedrooms} beds</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Bath className="h-4 w-4" />
                              <span>{property.bathrooms} baths</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Square className="h-4 w-4" />
                              <span>{property.sqft.toLocaleString()} sqft</span>
                            </div>
                          </div>
                        </div>

                        {/* Price Row */}
                        <div className="flex items-end justify-between pt-4 mt-4 border-t border-border">
                          <div className="flex gap-8">
                            <div>
                              <p className="text-xs text-muted-foreground">Total Value</p>
                              <p className="text-xl font-bold text-foreground">
                                {formatPrice(property.price)}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Per Unit</p>
                              <p className="text-lg font-semibold text-primary">
                                {formatPrice(property.pricePerUnit)}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">
                              {property.availableUnits} / {property.totalUnits} units available
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {filteredProperties.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">
                  No properties found matching your criteria.
                </p>
                <Button
                  variant="outline"
                  className="mt-4 bg-transparent"
                  onClick={() => {
                    setSelectedCountry("All");
                    setSelectedPriceRange(0);
                    setSearchQuery("");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </main>
    );
  }
