import { Award, BookOpen, Users, Briefcase } from "lucide-react";

const highlights = [
  { icon: Award, label: "5+ Years Experience" },
  { icon: BookOpen, label: "LLB Graduate" },
  { icon: Users, label: "500+ Happy Clients" },
  { icon: Briefcase, label: "All Courts Practice" },
];

const expertise = [
  "Property & Real Estate Law",
  "Contract Drafting & Review",
  "Civil & Criminal Litigation",
  "Family & Matrimonial Disputes",
  "Corporate & Business Law",
  "Consumer Protection",
];

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden shadow-lg">
              <img
                src="/Pramod.png"
                alt="Pramod Ravikant Mishra"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-accent rounded-2xl -z-10" />
          </div>

          {/* Content Side */}
          <div>
            <span className="text-accent font-semibold tracking-wide uppercase text-sm">
              About Me
            </span>

            <h2 className="heading-section text-foreground mt-3 mb-6 gold-underline">
              Committed to Legal Excellence
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              With over 5 years of experience in legal practice, I have dedicated my career
              to providing comprehensive legal solutions that protect my clients' interests
              and uphold justice. My practice spans across various areas of law, with a
              particular focus on civil litigation, criminal defense, and corporate law.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8">
              Based in Pune, Maharashtra, I represent clients before the District Courts,
              High Court, and various tribunals. My approach combines thorough legal
              knowledge with strategic thinking to deliver favorable outcomes for every case.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-4 bg-muted rounded-lg"
                >
                  <item.icon className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Expertise */}
            <div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-4">
                Areas of Expertise
              </h4>
              <div className="flex flex-wrap gap-2">
                {expertise.map((area) => (
                  <span
                    key={area}
                    className="px-4 py-2 bg-primary/5 text-primary rounded-full text-sm font-medium border border-primary/10"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
