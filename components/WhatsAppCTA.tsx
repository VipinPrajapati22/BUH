const phoneNumber = "919210930049";
const message = encodeURIComponent("Hello Bhagwati Uniform House, I want to discuss a uniform requirement.");

export default function WhatsAppCTA() {
  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-3 rounded-full border border-[#32d66b]/45 bg-[#0f8f43] px-5 py-3 text-sm font-black uppercase tracking-[0.12em] text-white shadow-[0_20px_55px_rgba(15,143,67,.34)] transition duration-500 hover:-translate-y-1"
      aria-label="Contact Bhagwati Uniform House on WhatsApp"
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#0f8f43]">WA</span>
      WhatsApp
    </a>
  );
}
