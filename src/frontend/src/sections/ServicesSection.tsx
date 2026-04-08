import type { Service } from "@/types/index";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const services: Service[] = [
  {
    id: "cleaning",
    icon: "🦷",
    title: "Teeth Cleaning",
    description:
      "Professional scaling and polishing that removes plaque, tartar, and surface stains. Our hygienists use ultrasonic instruments for a thorough, gentle clean.",
    benefits: [
      "Prevents gum disease",
      "Removes stubborn tartar",
      "Fresh breath guaranteed",
    ],
  },
  {
    id: "whitening",
    icon: "✨",
    title: "Teeth Whitening",
    description:
      "Clinically proven whitening treatments that brighten your smile by several shades. We offer in-clinic power whitening and take-home custom tray options.",
    benefits: [
      "Up to 8 shades brighter",
      "Safe & enamel-friendly",
      "Long-lasting results",
    ],
  },
  {
    id: "root-canal",
    icon: "🔬",
    title: "Root Canal Treatment",
    description:
      "Modern, painless root canal therapy to save infected or damaged teeth. We use rotary instruments and digital X-rays for precision and comfort.",
    benefits: [
      "Saves natural tooth",
      "Pain-free procedure",
      "Same-day completion often possible",
    ],
  },
  {
    id: "implants",
    icon: "🏆",
    title: "Dental Implants",
    description:
      "Premium titanium implants that look, feel, and function exactly like natural teeth. The gold standard for replacing missing teeth permanently.",
    benefits: [
      "Lifetime durability",
      "Preserves jawbone",
      "Natural appearance & feel",
    ],
  },
  {
    id: "braces",
    icon: "😁",
    title: "Braces & Aligners",
    description:
      "Comprehensive orthodontic solutions for all ages — from traditional metal braces to discreet clear aligners. Straighten your smile comfortably.",
    benefits: [
      "Metal & ceramic options",
      "Clear aligner available",
      "Improved bite & alignment",
    ],
  },
  {
    id: "smile-makeover",
    icon: "💎",
    title: "Smile Makeover",
    description:
      "A customized combination of cosmetic treatments — veneers, bonding, whitening, and more — designed to give you the smile of your dreams.",
    benefits: [
      "Fully personalized plan",
      "Multiple issues addressed",
      "Dramatic, lasting transformation",
    ],
  },
];

interface ServiceCardProps {
  service: Service;
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.article
      className="bg-card border border-border rounded-2xl p-6 flex flex-col hover-lift group"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      data-ocid={`service-card-${service.id}`}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-primary/8 flex items-center justify-center mb-4 text-2xl group-hover:bg-primary/15 transition-colors duration-200">
        {service.icon}
      </div>

      {/* Title */}
      <h3 className="font-display font-bold text-foreground text-lg mb-2.5 leading-snug">
        {service.title}
      </h3>

      {/* Description */}
      <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
        {service.description}
      </p>

      {/* Benefits */}
      <ul className="space-y-1.5" aria-label={`Benefits of ${service.title}`}>
        {service.benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <span className="font-body text-xs text-muted-foreground">
              {benefit}
            </span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-background"
      aria-label="Our dental services"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <span className="inline-block font-body text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
            Our Services
          </span>
          <h2 className="section-heading mb-4">
            Comprehensive Dental Care
            <br />
            <span className="text-primary">Under One Roof</span>
          </h2>
          <p className="section-subtext">
            From preventive care to advanced cosmetic procedures, we offer
            everything your smile needs — delivered with expertise, comfort, and
            modern technology.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* CTA below grid */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="font-body text-muted-foreground mb-4">
            Not sure which treatment you need?
          </p>
          <a
            href="tel:+919884242784"
            data-ocid="services-call-btn"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-xl font-semibold font-body text-sm hover:bg-primary/90 transition-smooth shadow-md"
          >
            📞 Call Us for a Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
