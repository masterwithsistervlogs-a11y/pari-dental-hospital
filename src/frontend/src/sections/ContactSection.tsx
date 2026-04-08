import { Button } from "@/components/ui/button";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";

const PHONE = "+919884242784";
const PHONE_DISPLAY = "+91 98842 42784";
const WA_MESSAGE = encodeURIComponent(
  "Hello! I'd like to book an appointment at Pari Dental Hospital.",
);
const WA_URL = `https://wa.me/${PHONE}?text=${WA_MESSAGE}`;
const MAPS_URL =
  "https://www.google.com/maps/search/Pari+Dental+Hospital+Velachery+Chennai";

const HOURS = [
  { day: "Monday – Saturday", time: "9:00 AM – 8:00 PM" },
  { day: "Sunday", time: "10 AM – 4 PM" },
];

const INFO_CARDS = [
  {
    icon: <MapPin className="w-5 h-5 text-primary" />,
    title: "Our Location",
    content: (
      <>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          Velachery – Tambaram Main Road
          <br />
          Chennai, Tamil Nadu 600073
          <br />
          India
        </p>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="contact-directions-link"
          className="inline-flex items-center gap-1 font-body text-xs text-primary font-medium mt-2 hover:underline"
        >
          Get Directions <ExternalLink className="w-3 h-3" />
        </a>
      </>
    ),
  },
  {
    icon: <Phone className="w-5 h-5 text-primary" />,
    title: "Phone",
    content: (
      <a
        href={`tel:${PHONE}`}
        data-ocid="contact-phone-link"
        className="font-display font-bold text-lg text-primary hover:underline block"
      >
        {PHONE_DISPLAY}
      </a>
    ),
  },
  {
    icon: <Clock className="w-5 h-5 text-primary" />,
    title: "Opening Hours",
    content: (
      <ul className="space-y-1.5">
        {HOURS.map((h) => (
          <li
            key={h.day}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5"
          >
            <span className="font-body text-sm text-foreground font-medium">
              {h.day}
            </span>
            <span className="font-body text-sm text-primary font-semibold">
              {h.time}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block font-body text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
            Find Us
          </span>
          <h2 className="section-heading mb-3">Get in Touch</h2>
          <p className="section-subtext max-w-xl mx-auto">
            We're conveniently located in Chennai. Walk in or reach out — our
            friendly team is ready to help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Info column */}
          <div className="lg:col-span-2 space-y-4">
            {INFO_CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                className="bg-card rounded-2xl border border-border p-5 shadow-subtle"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    {card.icon}
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-sm">
                    {card.title}
                  </h3>
                </div>
                {card.content}
              </motion.div>
            ))}

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <Button
                asChild
                data-ocid="contact-call-btn"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold rounded-xl py-3 transition-smooth shadow-md hover:shadow-elevated"
              >
                <a href={`tel:${PHONE}`}>
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                data-ocid="contact-whatsapp-btn"
                className="flex-1 border-whatsapp text-whatsapp hover:bg-whatsapp/5 font-body font-semibold rounded-xl py-3 transition-smooth"
              >
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Map column */}
          <motion.div
            className="lg:col-span-3 rounded-2xl overflow-hidden border border-border shadow-subtle bg-card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-primary/5 border-b border-border px-5 py-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-display font-semibold text-sm text-foreground">
                Pari Dental Hospital — Chennai
              </span>
            </div>
            <iframe
              title="Pari Dental Hospital Location"
              data-ocid="contact-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.1!2d80.2090!3d12.9667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzAwLjEiTiA4MMKwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
              width="100%"
              height="360"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Google Maps showing Pari Dental Hospital location in Chennai"
            />
            <div className="px-5 py-3 bg-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="font-body text-xs text-muted-foreground">
                📍 Velachery – Tambaram Main Road, Chennai 600073
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact-open-maps"
                className="font-body text-xs text-primary font-medium hover:underline flex items-center gap-1 shrink-0"
              >
                Open in Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Emergency strip */}
        <motion.div
          className="mt-10 rounded-2xl bg-primary px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div>
            <p className="font-display font-bold text-primary-foreground text-base">
              Dental Emergency?
            </p>
            <p className="font-body text-sm text-primary-foreground/80">
              Call us immediately — we prioritize urgent care patients.
            </p>
          </div>
          <a
            href={`tel:${PHONE}`}
            data-ocid="contact-emergency-btn"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary font-body font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-primary-foreground/90 transition-smooth shrink-0"
          >
            <Phone className="w-4 h-4" />
            {PHONE_DISPLAY}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
