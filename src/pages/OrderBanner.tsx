import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircleIcon, CloudArrowUpIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import Seo from '../components/Seo';

const heroImages = [
  { src: '/images/order-banner-hero.webp', alt: "Custom 'Happy Birthday' photobooth banner at an event by In The Moment ATL" },
  { src: '/images/order-banner-2.webp', alt: "'Capture the Moment' branded photobooth banner by In The Moment ATL" },
  { src: '/images/order-banner-3.webp', alt: "Custom 'Happy Birthday TAP' photobooth banner by In The Moment ATL" },
  { src: '/images/order-banner-4.webp', alt: "Custom university event photobooth banner by In The Moment ATL" },
  { src: '/images/order-banner-5.webp', alt: "Custom graduation 'Congratulations' photobooth banner by In The Moment ATL" },
  { src: '/images/order-banner-6.webp', alt: "Custom graduation photobooth banner set up at an event by In The Moment ATL" },
];

/**
 * To make orders actually send, create a free form at https://formspree.io
 * (it supports file attachments up to 10MB) and paste your form ID below.
 */
const FORMSPREE_FORM_ID = 'mojobjbe';

/**
 * Formspree's free plan blocks file uploads, so customer files are uploaded to
 * Cloudinary first and their links are sent to Formspree as text.
 * Set these up (free) at https://cloudinary.com:
 *   1. Sign up → your "Cloud name" is on the dashboard.
 *   2. Settings → Upload → Upload presets → Add → set "Signing Mode" to Unsigned → save its name.
 */
const CLOUDINARY_CLOUD_NAME = 'fdiopax2';
const CLOUDINARY_UPLOAD_PRESET = 'qetdrmpe';
const cloudinaryReady =
  CLOUDINARY_CLOUD_NAME !== 'YOUR_CLOUD_NAME' && CLOUDINARY_UPLOAD_PRESET !== 'YOUR_UPLOAD_PRESET';

async function uploadToCloudinary(file: File): Promise<string> {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`, {
    method: 'POST',
    body: fd,
  });
  if (!res.ok) throw new Error('Cloudinary upload failed');
  const data = await res.json();
  return data.secure_url as string;
}

const BASE_PRICE = 45; // per banner
const DESIGN_FEE = 20; // one-time, "design it for me"
const LAMINATE_FEE = 14; // per banner
const RUSH_FEE = 35; // flat

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const eventTypes = ['Wedding', 'Birthday', 'Corporate', 'Graduation', 'Baby Shower', 'Brand Activation', 'Other'];

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-primary-pink focus:outline-none focus:ring-2 focus:ring-primary-pink/30 transition';
const labelClass = 'block text-sm font-semibold text-gray-700 mb-2';

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary-pink">{children}</span>
      <span className="flex-1 h-px bg-gray-100" />
    </div>
  );
}

export default function OrderBanner() {
  const formRef = useRef<HTMLFormElement>(null);

  const [design, setDesign] = useState('');
  const [material, setMaterial] = useState('');
  const [fulfillment, setFulfillment] = useState('');
  const [rush, setRush] = useState('');
  const [copies, setCopies] = useState(1);
  const [fileName, setFileName] = useState('');
  const [logoName, setLogoName] = useState('');
  const [inspoCount, setInspoCount] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<{ kind: 'idle' | 'sending' | 'ok' | 'err'; msg: string }>({
    kind: 'idle',
    msg: '',
  });

  const [slide, setSlide] = useState(0);
  const goTo = (i: number) => setSlide((i + heroImages.length) % heroImages.length);
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % heroImages.length), 4500);
    return () => clearInterval(id);
  }, []);

  const isCustom = design === 'custom';
  const isOwn = design === 'own';
  const isShipping = fulfillment === 'ship';
  const isRush = rush === 'yes';

  const total = useMemo(() => {
    const perBanner = BASE_PRICE + (material === 'laminate' ? LAMINATE_FEE : 0);
    const designAdd = isCustom ? DESIGN_FEE : 0;
    const rushAdd = isRush ? RUSH_FEE : 0;
    return designAdd + perBanner * Math.max(1, copies) + rushAdd;
  }, [material, isCustom, isRush, copies]);

  const priceNote = [
    isShipping ? '+ shipping' : fulfillment === 'pickup' ? 'no shipping — pickup' : '+ shipping if shipped',
    isRush ? '· rush included' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const fileInputs = [...form.querySelectorAll<HTMLInputElement>('input[type=file]')];
    const hasFiles = fileInputs.some((inp) => inp.files && inp.files.length > 0);

    if (hasFiles && !cloudinaryReady) {
      setStatus({
        kind: 'err',
        msg: 'File uploads are being set up. Please submit without a file for now and email your artwork to qmekaila@gmail.com.',
      });
      return;
    }

    try {
      const fd = new FormData(form);

      // Formspree's free plan rejects raw files — upload them to Cloudinary and send links instead.
      if (hasFiles) {
        setStatus({ kind: 'sending', msg: 'Uploading your files…' });
        for (const inp of fileInputs) {
          fd.delete(inp.name);
          if (!inp.files || inp.files.length === 0) continue;
          const urls: string[] = [];
          for (const file of Array.from(inp.files)) {
            urls.push(await uploadToCloudinary(file));
          }
          fd.append(inp.name, urls.join('\n'));
        }
      }

      setStatus({ kind: 'sending', msg: 'Sending your order…' });
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        body: fd,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus({ kind: 'ok', msg: 'Order received — check your email for a confirmation and next steps.' });
        formRef.current?.reset();
        setDesign('');
        setMaterial('');
        setFulfillment('');
        setRush('');
        setCopies(1);
        setFileName('');
        setLogoName('');
        setInspoCount(0);
      } else {
        setStatus({ kind: 'err', msg: 'Something went wrong. Please email qmekaila@gmail.com directly.' });
      }
    } catch {
      setStatus({ kind: 'err', msg: 'Something went wrong. Please email qmekaila@gmail.com directly.' });
    }
  };

  return (
    <div className="pt-16">
      <Seo
        title="Custom Photobooth Banner — Order in Atlanta | In The Moment ATL"
        description="Order a custom photobooth banner in Atlanta. Upload your own design or we'll design it. Printed on fade-resistant bond paper, laminated option, same-day pickup or shipped. From $45."
        path="/order-banner"
      />

      {/* Split hero */}
      <section className="page-hero">
        <div className="container py-16 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="eyebrow mb-5">Custom Photobooth Banner</p>
              <h1 className="heading-1 text-ink mb-6">
                A Banner Made
                <span className="block italic text-primary-pink">for Your Booth</span>
              </h1>
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-8">
                Get a custom banner for your photobooth. Send us your own artwork, or let our team design
                one for you. Every banner is printed on premium, fade-resistant paper. Choose a laminated
                finish if you want to reuse it. Pick it up the same day in Atlanta, or we'll ship it to you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a href="#order" className="btn-primary">Start Your Order</a>
                <Link to="/contact" className="btn-secondary">Ask a Question</Link>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {['Upload your own or we design it', 'Paper or laminated', 'Same-day pickup'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircleIcon className="h-5 w-5 text-primary-pink" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right: visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              <div className="group relative rounded-3xl overflow-hidden shadow-glow-lg aspect-[4/5] max-h-[560px] bg-ink">
                {heroImages.map((img, i) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                      i === slide ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
                {/* Arrows */}
                <button
                  type="button"
                  aria-label="Previous banner"
                  onClick={() => goTo(slide - 1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-soft opacity-0 group-hover:opacity-100 transition hover:bg-white"
                >
                  <ChevronLeftIcon className="h-5 w-5 text-ink" />
                </button>
                <button
                  type="button"
                  aria-label="Next banner"
                  onClick={() => goTo(slide + 1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-soft opacity-0 group-hover:opacity-100 transition hover:bg-white"
                >
                  <ChevronRightIcon className="h-5 w-5 text-ink" />
                </button>
                {/* Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroImages.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Go to banner ${i + 1}`}
                      onClick={() => goTo(i)}
                      className={`h-2.5 rounded-full transition-all ${
                        i === slide ? 'w-6 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
              {/* Floating price badge */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-soft px-6 py-4 animate-float">
                <span className="block text-xs uppercase tracking-widest text-primary-pink">Starting at</span>
                <span className="text-3xl font-display font-bold text-ink">$45</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Order form */}
      <section id="order" className="section bg-blush">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
            {/* Left copy */}
            <motion.div {...fadeUp} className="lg:col-span-2 lg:sticky lg:top-24">
              <p className="eyebrow mb-4">Place Your Order</p>
              <h2 className="heading-2 text-ink mb-6">Build Your Banner</h2>
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-8">
                Tell us the details and we'll email a proof and your exact total before charging anything.
                Every banner is printed to order and made to fit your booth.
              </p>
              <ul className="space-y-4">
                {[
                  'Fade-resistant ink on 36 lb. bond paper',
                  'Laminate option for reuse',
                  'Same-day pickup in Atlanta',
                  'We proof it before we print',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircleIcon className="h-6 w-6 text-primary-pink flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Form */}
            <motion.form
              {...fadeUp}
              ref={formRef}
              onSubmit={handleSubmit}
              className="lg:col-span-3 bg-white rounded-2xl shadow-soft p-8 space-y-6"
            >
              {/* Contact */}
              <SectionHeading>Your Details</SectionHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="itm-name" className={labelClass}>Full name</label>
                  <input id="itm-name" name="Name" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor="itm-email" className={labelClass}>Email</label>
                  <input id="itm-email" type="email" name="Email" required className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="itm-phone" className={labelClass}>
                    Phone <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input id="itm-phone" type="tel" name="Phone" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="itm-date" className={labelClass}>Event date</label>
                  <input id="itm-date" type="date" name="Event date" required className={inputClass} />
                </div>
              </div>

              {/* Rush order */}
              <SectionHeading>Timing</SectionHeading>
              <div>
                <label className={labelClass}>Rush order?</label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: 'yes', label: `Yes — need it fast (+$${RUSH_FEE} rush fee)` },
                    { value: 'no', label: 'No — standard timing' },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className="flex items-start gap-3 rounded-xl border border-gray-200 p-4 cursor-pointer transition hover:border-primary-pink has-[:checked]:border-primary-pink has-[:checked]:bg-primary-pink/5"
                    >
                      <input
                        type="radio"
                        name="Rush order"
                        value={opt.value === 'yes' ? `Yes (+$${RUSH_FEE})` : 'No'}
                        required
                        onChange={() => setRush(opt.value)}
                        className="mt-1 accent-primary-pink"
                      />
                      <span className="text-sm font-semibold text-ink">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              {isRush && (
                <div>
                  <label htmlFor="itm-needby" className={labelClass}>Need it by</label>
                  <input id="itm-needby" type="date" name="Need-by date" required className={inputClass} />
                </div>
              )}

              {/* Booth type */}
              <SectionHeading>Your Booth</SectionHeading>
              <div>
                <label className={labelClass}>Which photobooth do you have?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { value: 'Inside-the-case (banner slides into the tower body)', label: 'Banner goes inside the case' },
                    { value: 'Outside slide-in (banner slides into an external sleeve)', label: 'Banner slides in from outside' },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className="flex items-start gap-3 rounded-xl border border-gray-200 p-4 cursor-pointer transition hover:border-primary-pink has-[:checked]:border-primary-pink has-[:checked]:bg-primary-pink/5"
                    >
                      <input type="radio" name="Photobooth type" value={opt.value} required className="mt-1 accent-primary-pink" />
                      <span className="text-sm font-semibold text-ink">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Print options */}
              <SectionHeading>Print Options</SectionHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="itm-copies" className={labelClass}>Number of copies</label>
                  <input
                    id="itm-copies"
                    type="number"
                    name="Number of copies"
                    min={1}
                    value={copies}
                    onChange={(e) => setCopies(Math.max(1, Number(e.target.value) || 1))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="itm-material" className={labelClass}>Lamination</label>
                  <select
                    id="itm-material"
                    name="Lamination"
                    required
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select an option</option>
                    <option value="paper">Paper — single use for the gig</option>
                    <option value="laminate">Laminated — durable, reusable (+${LAMINATE_FEE})</option>
                  </select>
                </div>
              </div>

              {/* Design */}
              <SectionHeading>Design</SectionHeading>
              <div>
                <label htmlFor="itm-design" className={labelClass}>Who's designing it?</label>
                <select
                  id="itm-design"
                  name="Design source"
                  required
                  value={design}
                  onChange={(e) => setDesign(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Choose an option</option>
                  <option value="own">I'll upload my own design</option>
                  <option value="custom">Design it for me (+${DESIGN_FEE})</option>
                </select>
              </div>

              {/* Own design → upload */}
              {isOwn && (
                <div>
                  <label htmlFor="itm-file" className={labelClass}>Your design</label>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={() => setDragging(false)}
                    className={`relative rounded-xl border-2 border-dashed p-6 text-center transition ${
                      dragging ? 'border-primary-pink bg-primary-pink/5' : 'border-gray-300 hover:border-primary-pink'
                    }`}
                  >
                    <input
                      id="itm-file"
                      type="file"
                      name="Design file"
                      accept=".png,.jpg,.jpeg,.pdf,.ai,.eps"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <CloudArrowUpIcon className="mx-auto h-8 w-8 text-primary-pink mb-2" />
                    <p className="text-sm text-gray-500">
                      {fileName ? (
                        <><strong className="text-ink">{fileName}</strong> selected — click to change</>
                      ) : (
                        <><strong className="text-ink">Click to upload</strong> or drag a file here — PNG, JPG, PDF, AI or EPS</>
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* Custom design → design information */}
              {isCustom && (
                <div className="space-y-5 rounded-xl bg-blush/60 p-5">
                  <p className="text-sm font-bold uppercase tracking-[0.15em] text-ink">Design Information</p>
                  <div>
                    <label htmlFor="itm-eventtype" className={labelClass}>Event type</label>
                    <select id="itm-eventtype" name="Event type" required className={inputClass}>
                      <option value="">Select event type</option>
                      {eventTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="itm-theme" className={labelClass}>Theme / color scheme</label>
                    <input id="itm-theme" name="Theme / color scheme" className={inputClass} placeholder="e.g. blush & gold, black tie, tropical" />
                  </div>
                  <div>
                    <label htmlFor="itm-text" className={labelClass}>Text to include</label>
                    <textarea id="itm-text" name="Text to include" rows={2} className={inputClass} placeholder="Names, date, hashtag, wording…" />
                  </div>
                  <div>
                    <label htmlFor="itm-logo" className={labelClass}>Logo upload <span className="text-gray-400 font-normal">(optional)</span></label>
                    <div className="relative rounded-xl border-2 border-dashed border-gray-300 p-4 text-center transition hover:border-primary-pink">
                      <input
                        id="itm-logo"
                        type="file"
                        name="Logo"
                        accept=".png,.jpg,.jpeg,.pdf,.ai,.eps,.svg"
                        onChange={(e) => setLogoName(e.target.files?.[0]?.name ?? '')}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <p className="text-sm text-gray-500">
                        {logoName ? <strong className="text-ink">{logoName}</strong> : <><strong className="text-ink">Upload your logo</strong> — PNG, SVG, PDF</>}
                      </p>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="itm-inspo" className={labelClass}>Inspiration photos <span className="text-gray-400 font-normal">(optional, multiple)</span></label>
                    <div className="relative rounded-xl border-2 border-dashed border-gray-300 p-4 text-center transition hover:border-primary-pink">
                      <input
                        id="itm-inspo"
                        type="file"
                        name="Inspiration photos"
                        accept="image/*"
                        multiple
                        onChange={(e) => setInspoCount(e.target.files?.length ?? 0)}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <p className="text-sm text-gray-500">
                        {inspoCount > 0 ? <strong className="text-ink">{inspoCount} photo{inspoCount > 1 ? 's' : ''} selected</strong> : <><strong className="text-ink">Add inspiration</strong> — select one or more images</>}
                      </p>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="itm-social" className={labelClass}>Social handles or website <span className="text-gray-400 font-normal">(optional)</span></label>
                    <input id="itm-social" name="Social / website" className={inputClass} placeholder="@yourhandle or yoursite.com" />
                  </div>
                  <div>
                    <label htmlFor="itm-vision" className={labelClass}>Tell us your vision</label>
                    <textarea id="itm-vision" name="Vision notes" rows={3} className={inputClass} placeholder="Anything you love, must-haves, the vibe you're going for…" />
                  </div>
                </div>
              )}

              {/* Fulfillment */}
              <SectionHeading>Get It</SectionHeading>
              <div>
                <label htmlFor="itm-fulfillment" className={labelClass}>How do you want to get it?</label>
                <select
                  id="itm-fulfillment"
                  name="Fulfillment"
                  required
                  value={fulfillment}
                  onChange={(e) => setFulfillment(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Choose an option</option>
                  <option value="pickup">Same-day pickup</option>
                  <option value="ship">Ship to me (3–10 business days)</option>
                </select>
              </div>
              {isShipping && (
                <div>
                  <label htmlFor="itm-address" className={labelClass}>Shipping address</label>
                  <textarea id="itm-address" name="Shipping address" required rows={2} placeholder="Street, city, state, ZIP" className={inputClass} />
                </div>
              )}

              {/* Final approval */}
              <SectionHeading>Final Approval</SectionHeading>
              <div className="space-y-3">
                {[
                  { name: 'Approval — proof', text: 'I understand production will not begin until I approve the proof.' },
                  { name: 'Approval — color', text: 'I understand colors may vary slightly from what I see on my screen.' },
                ].map((item) => (
                  <label key={item.name} className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" name={item.name} value="Agreed" required className="mt-1 h-5 w-5 accent-primary-pink flex-shrink-0" />
                    <span className="text-sm text-gray-700">{item.text}</span>
                  </label>
                ))}
              </div>

              <input type="hidden" name="Estimated total" value={`$${total}${isShipping ? ' (before shipping)' : ''}`} />

              {/* Live price */}
              <div className="flex items-center justify-between rounded-xl bg-blush px-5 py-4">
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gray-500">Estimated total</span>
                  {priceNote && <span className="text-xs text-gray-400">{priceNote}</span>}
                </div>
                <strong className="text-2xl font-display text-ink">${total}</strong>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-500 mb-4">We'll email a proof and your exact total before charging anything.</p>
                <button type="submit" className="btn-primary w-full" disabled={status.kind === 'sending'}>
                  {status.kind === 'sending' ? 'Sending…' : 'Submit Order'}
                </button>
              </div>

              {status.kind !== 'idle' && status.kind !== 'sending' && (
                <p role="status" className={`text-center text-sm font-medium ${status.kind === 'ok' ? 'text-green-600' : 'text-red-500'}`}>
                  {status.msg}
                </p>
              )}

              <p className="text-center text-sm text-gray-500">
                Questions? <Link to="/contact" className="text-primary-pink font-semibold hover:underline">Contact us</Link>.
              </p>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
}
