import { motion } from 'framer-motion';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { hotelData } from '../data/hotelData';
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';

export default function Contact({ prefillRoom }) {
  const { contact } = hotelData;

  const whatsappQuickUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Hotel Blue Heaven, I would like to enquire about a stay in Saharsa.'
  )}`;

  return (
    <section id="contact" className="scroll-mt-20 bg-ivory py-16 sm:py-22 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Get In Touch"
          heading="We Would Love to Hear From You"
          subtitle="Reach out to our reception desk for room enquiries, directions, or stay assistance in Saharsa."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between space-y-6 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Phone Card */}
              <div className="border border-navy/10 bg-white p-6 transition-colors hover:border-gold/60">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-ivory text-gold-dark">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-gold-dark">
                      Phone & Reception
                    </p>
                    <a
                      href={contact.phoneHref}
                      className="mt-1 block font-serif text-2xl font-medium text-navy transition-colors hover:text-gold-dark"
                    >
                      {contact.phoneDisplay}
                    </a>
                    <a
                      href={contact.secondaryPhoneHref}
                      className="mt-0.5 block font-serif text-xl font-medium text-navy transition-colors hover:text-gold-dark"
                    >
                      {contact.secondaryPhoneDisplay}
                    </a>
                    <a
                      href={contact.landlineHref}
                      className="mt-1 block text-sm text-muted transition-colors hover:text-navy"
                    >
                      Landline: {contact.landlineDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="border border-navy/10 bg-white p-6 transition-colors hover:border-gold/60">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-ivory text-gold-dark">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-gold-dark">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 block break-all text-base font-medium text-navy transition-colors hover:text-gold-dark"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Address Card */}
              <div className="border border-navy/10 bg-white p-6 transition-colors hover:border-gold/60">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-ivory text-gold-dark">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-gold-dark">
                      Location
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal">
                      {contact.fullAddress}
                    </p>
                    <a
                      href={contact.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-gold-dark transition-colors hover:text-navy"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp CTA Block */}
            <div className="border border-gold/40 bg-navy p-6 text-white">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-gold-light">
                Direct Desk Assistance
              </p>
              <p className="mt-2 font-serif text-2xl font-medium">
                Prefer WhatsApp?
              </p>
              <p className="mt-1.5 text-sm text-white/75">
                Start a direct conversation with our reception team for quick room enquiries.
              </p>
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-gold bg-gold px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase text-navy transition-colors hover:bg-gold-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Static Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <ContactForm prefillRoom={prefillRoom} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
