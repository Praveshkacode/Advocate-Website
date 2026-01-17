import { ContactForm } from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    details: ["Indrayani Nagar Sector 2, Building No. 69,", "Flat No. 4, Pune,", "Maharashtra – 411026"],
  },
  {
    icon: Phone,
    title: "Phone Number",
    details: ["+91 83904 43828", "+91 86240 28390"],
    isLink: true,
    linkType: "tel",
  },
  {
    icon: Mail,
    title: "Email Address",
    details: ["advocate.mishra@email.com"],
    isLink: true,
    linkType: "mailto",
  },
  {
    icon: Clock,
    title: "Office Timings",
    details: ["Monday - Saturday", "10:00 AM - 7:00 PM", "Sunday: By Appointment"],
  },
];

export const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold tracking-wide uppercase text-sm">
            Get In Touch
          </span>
          <h2 className="heading-section text-foreground mt-3 mb-6">
            Contact Us Today
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Ready to discuss your legal needs? Reach out to schedule a consultation 
            and let us help you navigate your legal matters.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="p-6 bg-muted rounded-xl"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <info.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                    {info.title}
                  </h4>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-muted-foreground text-sm">
                        {info.isLink ? (
                          <a
                            href={`${info.linkType}:${detail.replace(/\s/g, "")}`}
                            className="hover:text-accent transition-colors"
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden border border-border">
              <div className="aspect-video bg-muted flex items-center justify-center relative">
                <div className="text-center p-8">
                  <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
                  <p className="font-display text-xl font-semibold text-foreground mb-2">
                    Find Us on Map
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Indrayani Nagar, Pune, Maharashtra
                  </p>
                </div>
                {/* Map overlay pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 20px,
                        hsl(var(--primary)) 20px,
                        hsl(var(--primary)) 21px
                      ),
                      repeating-linear-gradient(
                        90deg,
                        transparent,
                        transparent 20px,
                        hsl(var(--primary)) 20px,
                        hsl(var(--primary)) 21px
                      )`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
};
