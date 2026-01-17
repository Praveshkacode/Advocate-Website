import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Business Owner",
    content:
      "Mr. Mishra handled my property dispute case with exceptional professionalism. His deep knowledge of property law and strategic approach helped us win a case that seemed impossible. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Deshmukh",
    role: "IT Professional",
    content:
      "I was going through a difficult divorce and needed someone who understood both the legal and emotional aspects. Mr. Mishra was not just my lawyer but a pillar of support throughout the process.",
    rating: 5,
  },
  {
    name: "Amit Kulkarni",
    role: "Entrepreneur",
    content:
      "For our company's legal compliance and contract matters, Mr. Mishra has been invaluable. His attention to detail and proactive approach has saved us from potential legal issues multiple times.",
    rating: 5,
  },
  {
    name: "Sunita Patil",
    role: "Homemaker",
    content:
      "Mr. Mishra's handling of my consumer case was exceptional. He explained every step clearly and fought for my rights. The compensation we received exceeded our expectations.",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding bg-muted/50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold tracking-wide uppercase text-sm">
            Testimonials
          </span>
          <h2 className="heading-section text-foreground mt-3 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Our clients' success stories speak to our commitment to excellence 
            and dedication to achieving the best possible outcomes.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-card p-8 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow group"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-accent/30 mb-4" />

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-accent fill-accent"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-display font-semibold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
