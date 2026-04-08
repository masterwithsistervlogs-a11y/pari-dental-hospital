import { Button } from "@/components/ui/button";
import { CalendarCheck, Phone } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { value: "4.5★", label: "Google Rating" },
  { value: "30+", label: "Patient Reviews" },
  { value: "15+", label: "Years Experience" },
  { value: "5000+", label: "Happy Patients" },
];

export default function HeroSection() {
  const handleBookAppointment = () => {
    const el = document.getElementById("appointment");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background image layer */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/assets/generated/hero-dental-clinic.dim_1200x700.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />

      {/* Gradient overlay — dental blue tones */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.18 0.12 257 / 0.88) 0%, oklch(0.28 0.1 250 / 0.75) 50%, oklch(0.52 0.15 257 / 0.65) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative blobs */}
      <div
        className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl z-10 pointer-events-none"
        style={{ background: "oklch(0.7 0.08 255)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-0 w-72 h-72 rounded-full opacity-15 blur-3xl z-10 pointer-events-none"
        style={{ background: "oklch(0.62 0.12 257)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary-foreground bg-white/20 backdrop-blur-sm border border-white/30 px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Trusted Dental Care · Chennai
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            Advanced Dental Care
            <br />
            <span className="text-secondary">in Chennai</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            className="font-body text-lg md:text-xl text-white/85 max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: "easeOut" }}
          >
            Providing modern, safe and comfortable dental treatments for
            families in Chennai. Your smile deserves the best care.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-14"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <a href="tel:+919884242784" data-ocid="hero-call-btn">
              <Button
                size="lg"
                className="gap-2.5 bg-white text-primary hover:bg-white/90 font-semibold font-body text-base px-8 h-13 shadow-lg w-full sm:w-auto"
              >
                <Phone className="w-4.5 h-4.5" />
                Call Now
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              onClick={handleBookAppointment}
              data-ocid="hero-book-btn"
              className="gap-2.5 border-2 border-white text-white hover:bg-white/15 font-semibold font-body text-base px-8 h-13 w-full sm:w-auto backdrop-blur-sm bg-white/10"
            >
              <CalendarCheck className="w-4.5 h-4.5" />
              Book Appointment
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="flex flex-wrap gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex flex-col"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.55 + i * 0.08 }}
              >
                <span className="font-display text-2xl font-bold text-white">
                  {stat.value}
                </span>
                <span className="font-body text-xs text-white/70">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20" aria-hidden="true">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-16"
          role="presentation"
        >
          <title>Wave divider</title>
          <path
            d="M0 60 L0 30 Q360 0 720 30 Q1080 60 1440 30 L1440 60 Z"
            fill="oklch(0.99 0 0)"
          />
        </svg>
      </div>
    </section>
  );
}
