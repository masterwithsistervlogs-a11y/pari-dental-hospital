import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919884242784";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello! I'd like to book an appointment at Pari Dental Hospital.",
);

export default function FloatingWhatsApp() {
  const handleClick = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
      data-ocid="floating-whatsapp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-whatsapp text-white rounded-full px-4 py-3 shadow-elevated hover:opacity-90 transition-smooth animate-float group"
    >
      <MessageCircle className="w-6 h-6 flex-shrink-0" />
      <span className="text-sm font-semibold whitespace-nowrap max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out">
        Chat with us
      </span>
    </button>
  );
}
