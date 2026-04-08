import { X, ZoomIn } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface GalleryCard {
  id: string;
  label: string;
  accent: string;
  emoji: string;
}

const GALLERY_ITEMS: GalleryCard[] = [
  {
    id: "g1",
    label: "Teeth Whitening — Before/After",
    accent: "from-primary/20 to-primary/40",
    emoji: "✨",
  },
  {
    id: "g2",
    label: "Smile Makeover",
    accent: "from-secondary/30 to-primary/30",
    emoji: "😁",
  },
  {
    id: "g3",
    label: "Dental Implant Result",
    accent: "from-primary/30 to-primary/50",
    emoji: "🦷",
  },
  {
    id: "g4",
    label: "Our Modern Clinic",
    accent: "from-primary/10 to-secondary/40",
    emoji: "🏥",
  },
  {
    id: "g5",
    label: "Braces Treatment",
    accent: "from-secondary/20 to-primary/35",
    emoji: "😊",
  },
  {
    id: "g6",
    label: "Happy Patient",
    accent: "from-primary/15 to-secondary/30",
    emoji: "🌟",
  },
  {
    id: "g7",
    label: "Root Canal Success",
    accent: "from-primary/25 to-primary/45",
    emoji: "💊",
  },
  {
    id: "g8",
    label: "Teeth Cleaning",
    accent: "from-secondary/25 to-primary/25",
    emoji: "🪥",
  },
];

function GalleryCard({
  item,
  index,
  onClick,
}: { item: GalleryCard; index: number; onClick: () => void }) {
  return (
    <motion.button
      data-ocid={`gallery-item-${item.id}`}
      className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      onClick={onClick}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ scale: 1.02 }}
      aria-label={`View ${item.label}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${item.accent}`} />
      {/* Decorative pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 25%, white 2px, transparent 2px), radial-gradient(circle at 75% 75%, white 2px, transparent 2px)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
        <span className="text-4xl">{item.emoji}</span>
        <p className="font-display font-semibold text-sm text-center text-foreground leading-snug px-2">
          {item.label}
        </p>
      </div>
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-300 flex items-center justify-center">
        <ZoomIn className="text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 w-8 h-8 drop-shadow-lg" />
      </div>
    </motion.button>
  );
}

function Lightbox({
  item,
  onClose,
}: { item: GalleryCard; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        tabIndex={-1}
        aria-modal="true"
        aria-label={item.label}
        data-ocid="gallery-lightbox"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={`aspect-square bg-gradient-to-br ${item.accent} flex flex-col items-center justify-center gap-4 p-8`}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 25% 25%, white 2px, transparent 2px), radial-gradient(circle at 75% 75%, white 2px, transparent 2px)",
                backgroundSize: "30px 30px",
              }}
            />
            <span className="text-8xl">{item.emoji}</span>
            <p className="font-display font-bold text-xl text-center text-foreground">
              {item.label}
            </p>
            <p className="font-body text-sm text-muted-foreground text-center">
              Pari Dental Hospital — Real Patient Result
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            data-ocid="gallery-lightbox-close"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-card transition-colors shadow-md"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function GallerySection() {
  const [selected, setSelected] = useState<GalleryCard | null>(null);

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block font-body text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
            Smile Gallery
          </span>
          <h2 className="section-heading mb-3">Our Treatment Results</h2>
          <p className="section-subtext max-w-xl mx-auto">
            Real transformations from our patients. Every smile tells a story of
            confidence restored.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_ITEMS.map((item, i) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={i}
              onClick={() => setSelected(item)}
            />
          ))}
        </div>

        <motion.p
          className="text-center mt-8 font-body text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Click any image to enlarge · Results may vary per patient
        </motion.p>
      </div>

      {selected && (
        <Lightbox item={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
