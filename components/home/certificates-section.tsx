import Image from "next/image";
import { Award, CheckCircle, FileCheck, Shield } from "lucide-react";

export function CertificatesSection() {
  const certificateHolders = [
    {
      name: "Marcus Thompson",
      property: "Beverly Hills Mansion",
      units: 15,
      date: "March 2024",
      avatar: "/avatars/marcus.jpg"
    },
    {
      name: "Sarah Mitchell",
      property: "Mayfair Townhouse",
      units: 8,
      date: "February 2024",
      avatar: "/avatars/sarah.jpg"
    },
    {
      name: "David Chen",
      property: "Vancouver Penthouse",
      units: 12,
      date: "January 2024",
      avatar: "/avatars/david.jpg"
    },
    {
      name: "Elizabeth Reynolds",
      property: "Miami Beach Penthouse",
      units: 20,
      date: "December 2023",
      avatar: "/avatars/elizabeth.jpg"
    },
    {
      name: "James Okonkwo",
      property: "Manhattan Townhouse",
      units: 5,
      date: "November 2023",
      avatar: "/avatars/james.jpg"
    },
    {
      name: "Victoria Bergström",
      property: "Cotswolds Manor",
      units: 10,
      date: "October 2023",
      avatar: "/avatars/victoria.jpg"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Certificate Holders */}
          <div>
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              Verified Owners
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              <span className="text-balance">Proud Certificate Holders</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Meet some of our happy investors who have received their official 
              ownership certificates. Each certificate represents verified ownership 
              in premium real estate properties.
            </p>

            {/* Certificate Holders List */}
            <div className="space-y-4">
              {certificateHolders.map((holder, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors"
                >
                  <div className="relative w-14 h-14 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    <Image
                      src={holder.avatar || "/placeholder.svg"}
                      alt={holder.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground truncate">{holder.name}</p>
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {holder.units} units in {holder.property}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-muted-foreground">Certified</p>
                    <p className="text-sm font-medium text-primary">{holder.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate Preview */}
          <div className="relative">
            {/* Main Certificate */}
            <div className="relative bg-card border-2 border-primary/20 rounded-2xl p-8 shadow-2xl">
              {/* Certificate Header */}
              <div className="text-center border-b border-border pb-6 mb-6">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  Certificate of Ownership
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  James Kennel Estates
                </p>
              </div>

              {/* Certificate Body */}
              <div className="text-center mb-6">
                <p className="text-muted-foreground mb-2">This certifies that</p>
                <p className="font-serif text-xl font-bold text-foreground mb-2">
                  [Investor Name]
                </p>
                <p className="text-muted-foreground mb-4">
                  is the rightful owner of
                </p>
                <p className="text-3xl font-bold text-primary mb-2">[X] Units</p>
                <p className="text-muted-foreground">in the property known as</p>
                <p className="font-serif text-lg font-semibold text-foreground mt-2">
                  [Property Name]
                </p>
              </div>

              {/* Certificate Footer */}
              <div className="flex justify-between items-end pt-6 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Certificate No.</p>
                  <p className="text-sm font-mono text-foreground">JKE-2024-XXXXX</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Issue Date</p>
                  <p className="text-sm text-foreground">DD/MM/YYYY</p>
                </div>
              </div>

              {/* Seal */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <div className="text-center">
                    <span className="text-primary-foreground font-bold text-xs">VERIFIED</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex justify-center gap-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm">Legally Binding</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <FileCheck className="h-5 w-5 text-primary" />
                <span className="text-sm">Fully Documented</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
