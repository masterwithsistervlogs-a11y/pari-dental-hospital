import { Badge } from "@/components/ui/badge";
import { Award, GraduationCap, Heart, Stethoscope } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface Specialization {
  icon: ReactNode;
  label: string;
}

const specializations: Specialization[] = [
  { icon: <Stethoscope className="w-4 h-4" />, label: "Dental Implants" },
  { icon: <Heart className="w-4 h-4" />, label: "Root Canals" },
  { icon: <Award className="w-4 h-4" />, label: "Smile Makeover" },
  { icon: <GraduationCap className="w-4 h-4" />, label: "Cosmetic Dentistry" },
];

const credentials = [
  { label: "Qualification", value: "BDS, MDS" },
  { label: "Specialization", value: "Oral & Maxillofacial Surgery" },
  { label: "Experience", value: "15+ Years" },
  { label: "Patients Treated", value: "5000+" },
];

export default function DoctorSection() {
  return (
    <section id="doctor" className="py-20 md:py-28 bg-muted/30">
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
            Meet Your Doctor
          </span>
          <h2 className="section-heading mb-3">Expert Care You Can Trust</h2>
          <p className="section-subtext max-w-xl mx-auto">
            Led by a highly qualified specialist with over 15 years of
            experience in advanced dental procedures.
          </p>
        </motion.div>

        {/* Doctor Card */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Image Column */}
          <motion.div
            className="flex justify-center md:justify-end"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              {/* Blue accent ring */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 blur-sm" />
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden border-4 border-primary/20 shadow-xl">
                <img
                  src="/assets/generated/doctor-narasimman.dim_400x400.jpg"
                  alt="Dr. M Narasimman - Lead Dentist at Pari Dental Hospital"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Experience badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-2xl px-4 py-3 shadow-lg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <p className="font-display text-2xl font-bold leading-none">
                  15+
                </p>
                <p className="font-body text-xs mt-0.5 opacity-90">
                  Years Exp.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1">
              Dr. M Narasimman
            </h3>
            <p className="font-body text-primary font-semibold text-base mb-4">
              BDS, MDS — Oral & Maxillofacial Surgery
            </p>

            {/* Credentials grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {credentials.map((cred) => (
                <div
                  key={cred.label}
                  className="bg-card border border-border rounded-xl px-4 py-3 shadow-subtle"
                >
                  <p className="font-body text-xs text-muted-foreground uppercase tracking-wide mb-0.5">
                    {cred.label}
                  </p>
                  <p className="font-display text-sm font-semibold text-foreground leading-tight">
                    {cred.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Bio */}
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Dr. Narasimman is passionate about delivering patient-centered
              care that prioritizes comfort and long-term oral health. He
              combines advanced techniques with a gentle chairside manner,
              ensuring every patient leaves with a confident, healthy smile. His
              expertise spans complex reconstructions to full-mouth smile
              makeovers.
            </p>

            {/* Specializations */}
            <div>
              <p className="font-body text-xs text-muted-foreground uppercase tracking-wide mb-2 font-semibold">
                Specializations
              </p>
              <div className="flex flex-wrap gap-2">
                {specializations.map((spec) => (
                  <Badge
                    key={spec.label}
                    variant="secondary"
                    className="flex items-center gap-1.5 px-3 py-1.5 font-body text-sm text-primary bg-primary/10 border-primary/20 hover:bg-primary/15 transition-colors"
                  >
                    {spec.icon}
                    {spec.label}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
