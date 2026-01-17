import { Award, Lock, TrendingUp, Heart, IndianRupee, Clock } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "5+ Years Experience",
    description:
      "A decade of legal practice with proven expertise across multiple areas of law.",
  },
  {
    icon: Lock,
    title: "Client Confidentiality",
    description:
      "Your information is protected with the highest standards of attorney-client privilege.",
  },
  {
    icon: TrendingUp,
    title: "High Success Rate",
    description:
      "98% success rate in cases handled, ensuring the best possible outcomes for clients.",
  },
  {
    icon: Heart,
    title: "Professional Ethics",
    description:
      "Committed to the highest standards of legal ethics and professional conduct.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Consultation",
    description:
      "Quality legal services at fair and transparent pricing without hidden costs.",
  },
  {
    icon: Clock,
    title: "Timely Resolution",
    description:
      "Strategic approach focused on efficient and timely resolution of your legal matters.",
  },
];

export const WhyChooseSection = () => {
  return (
    <section id="why-choose" className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div>
            <span className="text-accent font-semibold tracking-wide uppercase text-sm">
              Why Choose Me
            </span>
            <h2 className="heading-section text-foreground mt-3 mb-6 gold-underline">
              Your Trusted Legal Partner
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              When you choose me as your legal representative, you're choosing 
              a dedicated advocate who will fight tirelessly for your rights. 
              My commitment to excellence, combined with years of experience, 
              ensures that you receive the best possible legal representation.
            </p>
            <div className="p-6 bg-primary rounded-xl">
              <p className="text-primary-foreground italic font-display text-lg leading-relaxed">
                "Justice is not just a word, it's a commitment. Every case I take 
                is a promise to fight for what's right."
              </p>
              <p className="text-accent font-semibold mt-4">
                — Pramod Ravikant Mishra
              </p>
            </div>
          </div>

          {/* Reasons Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className="p-6 bg-card rounded-xl border border-border hover:border-accent/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <reason.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                  {reason.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
