import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-background mb-6">
            <span className="text-balance">
              Ready to Start Building Wealth?
            </span>
          </h2>
          <p className="text-background/70 text-lg leading-relaxed mb-8">
            Join over 2,500 investors who have already discovered the power of
            tokenized real estate. Browse our premium properties and start your
            investment journey today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8"
            >
              <Link href="/properties">
                Explore Properties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background/30 text-background hover:bg-background/10 text-base px-8 bg-transparent"
            >
              <a
                href="https://wa.me/13212360824
"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Contact Us
              </a>
            </Button>
          </div>

          <p className="text-background/50 text-sm mt-8">
            Questions? Our investment advisors are available 24/7 to help you
            get started.
          </p>
        </div>
      </div>
    </section>
  );
}
