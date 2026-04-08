import { Award, HeartPulse, ShieldCheck, Star } from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  {
    icon: Star,
    title: "4.5★ Google Rating",
    description:
      "Rated by 30+ verified patients for our exceptional care and results.",
  },
  {
    icon: ShieldCheck,
    title: "Advanced Equipment",
    description:
      "We invest in the latest dental technology for precise, pain-free treatments.",
  },
  {
    icon: HeartPulse,
    title: "Patient Comfort First",
    description:
      "A calming, clinic atmosphere designed to ease dental anxiety.",
  },
  {
    icon: Award,
    title: "15+ Years Experience",
    description:
      "Dr. M Narasimman brings over 15 years of clinical expertise to every case.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-muted/30"
      aria-label="About Pari Dental Hospital"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-block font-body text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              About Us
            </span>
            <h2 className="section-heading mb-5">
              Pari Dental Hospital —<br />
              <span className="text-primary">Where Smiles Are Transformed</span>
            </h2>
            <p className="section-subtext mb-5">
              Located on Velachery–Tambaram Main Road, Pari Dental Hospital has
              been Chennai's trusted destination for comprehensive dental care.
              We combine clinical excellence with genuine patient compassion to
              deliver treatments that are both effective and comfortable.
            </p>
            <p className="section-subtext mb-8">
              From routine check-ups to complex smile makeovers, our team uses
              cutting-edge technology and proven techniques to ensure
              outstanding, long-lasting results for every patient and family we
              serve.
            </p>

            {/* Google Rating callout */}
            <div className="inline-flex items-center gap-3 bg-card border border-border rounded-2xl px-5 py-3.5 shadow-subtle">
              <div className="flex items-center gap-0.5">
                {["s1", "s2", "s3", "s4"].map((key) => (
                  <Star
                    key={key}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <Star
                  className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  strokeWidth={0}
                />
              </div>
              <div>
                <p className="font-display font-bold text-foreground text-sm leading-tight">
                  4.5 Stars on Google
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  30+ verified patient reviews
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-card border border-border rounded-2xl p-5 hover-lift"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-sm mb-1.5">
                  {item.title}
                </h3>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
