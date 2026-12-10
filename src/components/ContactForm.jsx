import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { hotelData } from '../data/hotelData';

export default function ContactForm({ prefillRoom = '' }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (prefillRoom) {
      setForm((prev) => ({
        ...prev,
        message: `Hello Hotel Blue Heaven, I would like to enquire about the ${prefillRoom} and its availability.`,
      }));
    }
  }, [prefillRoom]);

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (!digits || digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildEnquiryText = () => {
    const lines = [
      'Enquiry for Hotel Blue Heaven, Saharsa',
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
    ];
    if (form.email.trim()) {
      lines.push(`Email: ${form.email.trim()}`);
    }
    lines.push('', 'Message:', form.message.trim());
    return lines.join('\n');
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      `Hotel Enquiry — ${form.fullName.trim()} | Hotel Blue Heaven`
    );
    const body = encodeURIComponent(buildEnquiryText());
    window.location.href = `mailto:${hotelData.contact.email}?subject=${subject}&body=${body}`;

    setFeedback(
      'Your email application has been opened with your enquiry pre-filled. You may also send it directly on WhatsApp below.'
    );
  };

  const handleWhatsAppSubmit = () => {
    if (!validate()) return;

    const text = encodeURIComponent(buildEnquiryText());
    const url = `https://wa.me/${hotelData.contact.whatsappNumber}?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setFeedback(
      'WhatsApp has been opened in a new tab with your enquiry message ready to send.'
    );
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (feedback) setFeedback(null);
  };

  return (
    <form
      onSubmit={handleEmailSubmit}
      noValidate
      className="border border-navy/10 bg-white p-5 sm:p-8 lg:p-10"
    >
      <div className="mb-7 border-b border-navy/10 pb-5">
        <h3 className="font-serif text-2xl font-medium text-navy sm:text-3xl">
          Send an Enquiry
        </h3>
        <p className="mt-2 text-sm text-muted">
          Complete the form below to compose your enquiry via Email or WhatsApp directly with our front desk.
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-xs font-medium tracking-[0.14em] uppercase text-navy"
          >
            Full Name <span className="text-gold-dark">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange('fullName')}
            placeholder="Your full name"
            autoComplete="name"
            className="w-full border border-navy/20 bg-ivory/40 px-4 py-3 text-base text-charcoal placeholder:text-muted/70 transition-colors focus:border-gold focus:bg-white focus:outline-none sm:text-sm"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-xs font-medium tracking-[0.14em] uppercase text-navy"
            >
              Phone Number <span className="text-gold-dark">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange('phone')}
              placeholder="+91 98XXX XXXXX"
              autoComplete="tel"
              className="w-full border border-navy/20 bg-ivory/40 px-4 py-3 text-base text-charcoal placeholder:text-muted/70 transition-colors focus:border-gold focus:bg-white focus:outline-none sm:text-sm"
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-medium tracking-[0.14em] uppercase text-navy"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              placeholder="name@example.com"
              autoComplete="email"
              className="w-full border border-navy/20 bg-ivory/40 px-4 py-3 text-base text-charcoal placeholder:text-muted/70 transition-colors focus:border-gold focus:bg-white focus:outline-none sm:text-sm"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-xs font-medium tracking-[0.14em] uppercase text-navy"
          >
            Message <span className="text-gold-dark">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            value={form.message}
            onChange={handleChange('message')}
            placeholder="Share your preferred dates, room preference, or questions..."
            className="w-full resize-y border border-navy/20 bg-ivory/40 px-4 py-3 text-base text-charcoal placeholder:text-muted/70 transition-colors focus:border-gold focus:bg-white focus:outline-none sm:text-sm"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
          )}
        </div>

        {feedback && (
          <div
            role="status"
            className="flex items-start gap-3 border border-gold/50 bg-ivory px-4 py-3.5 text-xs leading-relaxed text-navy"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
            <p>{feedback}</p>
          </div>
        )}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center gap-2 border border-navy bg-navy px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Submit Enquiry</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppSubmit}
            className="inline-flex flex-1 items-center justify-center gap-2 border border-gold bg-transparent px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-navy transition-all duration-300 hover:bg-gold hover:text-navy"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </button>
        </div>
      </div>
    </form>
  );
}
