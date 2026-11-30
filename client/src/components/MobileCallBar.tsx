import { Link } from "wouter";
import { Phone, FileText } from "lucide-react";

const TERRA = "oklch(0.55 0.13 40)";
const CHARCOAL = "oklch(0.18 0.01 50)";

// Sticky bottom bar on phones only: one tap to call, one tap to the quote form.
export default function MobileCallBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-2 gap-2 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] bg-white"
      style={{ borderTop: "1px solid oklch(0.9 0.005 60)", boxShadow: "0 -4px 12px rgba(0,0,0,0.06)" }}
    >
      <a
        href="tel:+14084756303"
        className="flex items-center justify-center gap-2 py-3 rounded-sm text-sm font-medium border"
        style={{ borderColor: CHARCOAL, color: CHARCOAL, fontFamily: "'DM Sans', sans-serif" }}
      >
        <Phone size={16} /> Call
      </a>
      <Link
        href="/contact#form"
        className="flex items-center justify-center gap-2 py-3 rounded-sm text-sm font-medium text-white"
        style={{ backgroundColor: TERRA, fontFamily: "'DM Sans', sans-serif" }}
      >
        <FileText size={16} /> Get a Quote
      </Link>
    </div>
  );
}
