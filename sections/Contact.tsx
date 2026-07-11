const phoneDisplay = "+91 9210930049";
const phoneHref = "tel:+919210930049";
const email = "bhagwatiuniformhouse@gmail.com";
const locationUrl = "https://share.google/HZJKb2EKR5gX4Rvqn";
const whatsappUrl = "https://wa.me/919210930049?text=Hello%20Bhagwati%20Uniform%20House%2C%20I%20want%20to%20discuss%20a%20uniform%20requirement.";

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-screen overflow-hidden bg-black py-24">
      <div className="absolute inset-0 bg-[url('/images/video-poster.svg')] bg-cover bg-center opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-navy/80" />
      <div className="section-shell relative z-10 flex min-h-[calc(100vh-12rem)] items-center">
        <div className="max-w-4xl">
          <h2 className="font-display text-6xl font-black uppercase leading-none sm:text-8xl">Have a requirement?</h2>
          <p className="mt-7 max-w-lg text-lg leading-8 text-white/68">
            Share your uniform requirement and our team will help you plan fabric, customization, quantity, and delivery.
          </p>
          <div className="mt-10 grid gap-4 text-white/72">
            <p>
              <span className="text-gold">Phone:</span>{" "}
              <a className="transition hover:text-gold" href={phoneHref}>{phoneDisplay}</a>
            </p>
            <p>
              <span className="text-gold">Email:</span>{" "}
              <a className="transition hover:text-gold" href={`mailto:${email}`}>{email}</a>
            </p>
            <p>
              <span className="text-gold">Location:</span>{" "}
              <a className="transition hover:text-gold" href={locationUrl} target="_blank" rel="noreferrer">Open Google Maps</a>
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="luxury-button" href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp Us
            </a>
            <a className="luxury-button outline" href={`mailto:${email}`}>
              Email Directly
            </a>
            <a className="luxury-button outline" href={phoneHref}>
              Call Now
            </a>
            <a className="luxury-button outline" href={locationUrl} target="_blank" rel="noreferrer">
              View Location
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
