import Image from "next/image";
import { Building2, Coins, FileCheck, Users } from "lucide-react";

export function AboutSection() {
  const features = [
    {
      icon: Coins,
      title: "Tokenized Ownership",
      description: "Purchase fractional units of luxury properties. Each unit represents real ownership in high-value real estate assets."
    },
    {
      icon: FileCheck,
      title: "Official Certificates",
      description: "Receive legally binding ownership certificates for every unit purchased. Your investment is documented and secured."
    },
    {
      icon: Building2,
      title: "Premium Properties",
      description: "Access exclusive properties in prime locations across the USA, UK, and Canada. Handpicked for maximum value appreciation."
    },
    {
      icon: Users,
      title: "Community of Investors",
      description: "Join thousands of investors building wealth through real estate. Benefit from collective buying power and shared expertise."
    }
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              About Us
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              <span className="text-balance">Real Estate Investment, Reimagined</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              At Trade Locker Estates, we believe everyone deserves access to 
              premium real estate investment opportunities. Through our innovative 
              tokenized ownership model, you can purchase units in luxury properties 
              worldwide, starting from just one unit.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our properties are carefully selected in prime locations across 
              America, the United Kingdom, and Canada. Each property undergoes 
              rigorous due diligence to ensure maximum value appreciation and 
              investment security for our clients.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/about-building.jpg"
                alt="Luxury building"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-2xl border border-border max-w-xs">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">JK</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Trade locker Estates</p>
                  <p className="text-sm text-muted-foreground">Founder & CEO</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground italic">
                {"\"Our mission is to democratize real estate investment, making luxury property ownership accessible to everyone.\""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
