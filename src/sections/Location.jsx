import { motion } from 'framer-motion';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { hotelData } from '../data/hotelData';
import SectionTitle from '../components/SectionTitle';

export default function Location() {
  const { contact } = hotelData;

  return (
    <section id="location" className="scroll-mt-20 border-y border-navy/10 bg-white py-16 sm:py-22 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Location"
          heading="Find Us in Saharsa"
          subtitle="Conveniently located in Saharsa, Bihar for business visitors and travelling families."
        />

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Location Information Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between border border-navy/10 bg-ivory p-8 sm:p-10 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-gold-dark">
                Hotel Address
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-navy">
                {hotelData.displayName}
              </h3>

              <div className="my-6 h-px w-14 bg-gold" aria-hidden="true" />

              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-navy">Address</dt>
                    <dd className="mt-1 leading-relaxed text-muted">
                      {contact.addressLine}
                      <br />
                      {contact.cityRegion}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-navy">Telephone</dt>
                    <dd className="mt-1 space-y-0.5 text-muted">
                      <div>
                        <a
                          href={contact.phoneHref}
                          className="transition-colors hover:text-navy"
                        >
                          {contact.phoneDisplay}
                        </a>
                      </div>
                      <div>
                        <a
                          href={contact.secondaryPhoneHref}
                          className="transition-colors hover:text-navy"
                        >
                          {contact.secondaryPhoneDisplay}
                        </a>
                      </div>
                      <div>
                        <a
                          href={contact.landlineHref}
                          className="transition-colors hover:text-navy"
                        >
                          {contact.landlineDisplay}
                        </a>
                      </div>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-navy">Email</dt>
                    <dd className="mt-1 text-muted">
                      <a
                        href={`mailto:${contact.email}`}
                        className="break-all transition-colors hover:text-navy"
                      >
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-navy/10">
              <a
                href={contact.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-navy bg-navy px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Configurable Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="min-h-[280px] overflow-hidden border border-navy/10 bg-ivory-dark sm:min-h-[360px] lg:col-span-7"
          >
            <iframe
              title="Hotel Blue Heaven location map in Saharsa, Bihar"
              src={contact.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[280px] w-full border-0 sm:min-h-[360px] lg:min-h-[460px]"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
