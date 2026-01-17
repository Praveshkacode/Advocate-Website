import { ServiceCard } from "@/components/ServiceCard";
import {
  Scale,
  Shield,
  Heart,
  Home,
  Building2,
  MessageSquare,
  Gavel,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Property Disputes",
    description:
      "Expert assistance in land acquisition, title disputes, partition matters, and real estate transactions.",
  },
  {
    icon: Building2,
    title: "Corporate Law",
    description:
      "Business formation, compliance, contract drafting, and corporate governance advisory services.",
  },
  {
    icon: MessageSquare,
    title: "Legal Consultation",
    description:
      "Professional legal advice and guidance on all matters to help you make informed decisions.",
  },
  {
    icon: Scale,
    title: "Civil Law",
    description:
      "Comprehensive civil litigation services including property disputes, contract matters, and recovery suits.",
  },
  {
    icon: Shield,
    title: "Criminal Law",
    description:
      "Strong criminal defense representation, bail applications, and protection of your legal rights.",
  },
  {
    icon: Heart,
    title: "Family Law",
    description:
      "Sensitive handling of divorce, custody, maintenance, and domestic matters with care and discretion.",
  },
  {
    icon: Gavel,
    title: "Court Representation",
    description:
      "Skilled advocacy before District Courts, High Courts, and various tribunals across Maharashtra.",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-muted/50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold tracking-wide uppercase text-sm">
            Our Services
          </span>
          <h2 className="heading-section text-foreground mt-3 mb-6">
            Comprehensive Legal Solutions
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From civil litigation to corporate law, we offer a wide range of legal 
            services tailored to meet your specific needs with professionalism and expertise.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
