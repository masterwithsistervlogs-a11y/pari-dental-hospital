import { BadgeDollarSign, Smile, UserCheck, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface ValueCard {
  icon: ReactNode;
  title: string;
  subtitle: string;
  description: string;
}

const values: ValueCard[] = [
  {
    icon: <UserCheck className="w-7 h-7" />,
    title: "Experienced Dentists",
    subtitle: "10+ Years of Practice",
    description:
      "Our team brings over a decade of hands-on expertise, delivering reliable results across all dental specialties with precision and care.",
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: "Modern Technology",
    subtitle: "Latest Dental Equipment",
    description:
      "We invest in cutting-edge digital X-rays, laser dentistry, and CAD/CAM technology for accurate, minimally invasive treatments.",
  },
  {
    icon: <BadgeDollarSign className="w-7 h-7" />,
    title: "Affordable Treatment",
    subtitle: "Quality Care at Fair Prices",
    description:
      "We believe everyone deserves a healthy smile. Our transparent pricing and flexible payment options make quality dental care accessible.",
  },
  {
    icon: <Smile className="w-7 h-7" />,
    title: "Friendly Patient Care",
    subtitle: "Stress-Free Environment",
    description:
      "From your first call to post-treatment follow-up, our warm and attentive team ensures every visit is relaxed and anxiety-free.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block font-body text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
            Why Pari Dental
          </span>
          <h2 className="section-heading mb-3">Why Thousands Trust Us</h2>
          <p className="section-subtext max-w-xl mx-auto">
            We go beyond dental treatment — we build lasting relationships
            rooted in trust, comfort, and exceptional outcomes.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((card, index) => (
            <motion.div
              key={card.title}
              data-ocid={`why-us-card-${index}`}
              className="group bg-card border border-border rounded-2xl p-6 shadow-subtle hover:shadow-md hover:-translate-y-1.5 transition-smooth cursor-default"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                {card.icon}
              </div>

              {/* Content */}
              <h3 className="font-display text-lg font-bold text-foreground mb-1">
                {card.title}
              </h3>
              <p className="font-body text-xs text-primary font-semibold uppercase tracking-wide mb-2">
                {card.subtitle}
              </p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom stat bar */}
        <motion.div
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 bg-primary rounded-2xl p-6 md:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { value: "5000+", label: "Happy Patients" },
            { value: "15+", label: "Years Experience" },
            { value: "6+", label: "Services Offered" },
            { value: "4.5★", label: "Google Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-bold text-primary-foreground">
                {stat.value}
              </p>
              <p className="font-body text-sm text-primary-foreground/80 mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
