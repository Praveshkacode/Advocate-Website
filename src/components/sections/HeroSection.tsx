import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export const HeroSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, hsl(220 60% 15%) 0%, hsl(220 50% 25%) 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 w-1 h-32 bg-gradient-to-b from-accent to-transparent" />
      <div className="absolute top-0 right-0 w-1 h-32 bg-gradient-to-b from-accent to-transparent" />

      <div className="container-custom relative z-10 py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Preheading */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 rounded-full px-5 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-accent rounded-full" />
            <span className="text-primary-foreground/90 text-sm font-medium tracking-wide">
              Legal Excellence Since 2020
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="heading-display text-primary-foreground mb-6 animate-slide-up">
            Mr. Pramod Ravikant{" "}
            <span className="text-accent">Mishra</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-primary-foreground/80 font-display mb-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Advocate | Legal Consultant
          </p>

          {/* Tagline */}
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Dedicated to providing exceptional legal services with integrity, 
            expertise, and a commitment to achieving the best outcomes for every client.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Button
              variant="hero"
              size="xl"
              onClick={() => scrollToSection("#contact")}
            >
              Book Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              variant="heroOutline"
              size="xl"
              onClick={() => scrollToSection("#contact")}
            >
              <Phone className="w-5 h-5 mr-2" />
              Contact Now
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-primary-foreground/20 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div>
              <p className="text-4xl md:text-5xl font-display font-bold text-accent">5+</p>
              <p className="text-primary-foreground/70 mt-2">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-display font-bold text-accent">500+</p>
              <p className="text-primary-foreground/70 mt-2">Cases Won</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-display font-bold text-accent">98%</p>
              <p className="text-primary-foreground/70 mt-2">Success Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
