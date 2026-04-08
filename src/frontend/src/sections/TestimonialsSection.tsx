import type { Testimonial } from "@/types/index";
import { motion } from "motion/react";

const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya S.",
    rating: 5,
    treatment: "Teeth Whitening",
    text: "I came in feeling self-conscious about my smile, and I left absolutely beaming! The teeth whitening treatment was gentle, and the results were stunning — my teeth are brighter than ever. I finally smile without hesitation in photos. The entire team made me feel so comfortable from start to finish.",
  },
  {
    id: "t2",
    name: "Ravi Kumar",
    rating: 5,
    treatment: "Dental Implant",
    text: "After years of avoiding smiling due to a missing tooth, the implant Dr. Narasimman placed feels completely natural — like I never lost a tooth at all. The procedure was smoother than I expected, and the follow-up care was exceptional. Truly professional service from a truly skilled team.",
  },
  {
    id: "t3",
    name: "Meena Devi",
    rating: 5,
    treatment: "Root Canal",
    text: "I was terrified of the root canal, but the experience was completely pain-free! Dr. Narasimman explained every step, kept me calm, and finished faster than I imagined. I had zero pain during or after. I wish I had come to Pari Dental Hospital years ago. Highly recommend to anyone anxious about dental visits.",
  },
];

const STAR_PATH =
  "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z";

const STAR_POSITIONS = ["1st", "2nd", "3rd", "4th", "5th"] as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {STAR_POSITIONS.map((pos, i) => (
        <svg
          key={pos}
          className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-border"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <title>{`${pos} star`}</title>
          <path d={STAR_PATH} />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: { testimonial: Testimonial; index: number }) {
  const initials = testimonial.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <motion.div
      data-ocid={`testimonial-card-${testimonial.id}`}
      className="bg-card border border-border rounded-2xl p-6 shadow-subtle flex flex-col gap-4 hover:shadow-md transition-smooth"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
    >
      {/* Rating */}
      <StarRating rating={testimonial.rating} />

      {/* Quote */}
      <blockquote className="font-body text-sm text-muted-foreground leading-relaxed flex-1">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-border">
        <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center flex-shrink-0">
          <span className="font-display text-sm font-bold text-primary">
            {initials}
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-foreground truncate">
            {testimonial.name}
          </p>
          <p className="font-body text-xs text-primary font-medium truncate">
            {testimonial.treatment}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-muted/30">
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
            Patient Stories
          </span>
          <h2 className="section-heading mb-3">What Our Patients Say</h2>
          <p className="section-subtext max-w-xl mx-auto">
            Real experiences from real patients — hundreds of smiles transformed
            and thousands of stories of renewed confidence.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>

        {/* Google Rating Badge */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div
            data-ocid="google-rating-badge"
            className="inline-flex items-center gap-4 bg-card border border-border rounded-2xl px-6 py-4 shadow-subtle"
          >
            {/* Google G logo */}
            <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center flex-shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                aria-label="Google"
                role="img"
              >
                <title>Google</title>
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5" aria-label="4.5 out of 5 stars">
                  {STAR_POSITIONS.map((pos, i) => (
                    <svg
                      key={pos}
                      className={`w-4 h-4 ${i < 4 ? "text-yellow-400" : "text-yellow-300"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <title>{`${pos} star`}</title>
                      <path d={STAR_PATH} />
                    </svg>
                  ))}
                </div>
                <span className="font-display text-lg font-bold text-foreground">
                  4.5
                </span>
              </div>
              <p className="font-body text-xs text-muted-foreground mt-0.5">
                Based on{" "}
                <span className="font-semibold text-foreground">
                  30+ Google Reviews
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
