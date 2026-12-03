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
const DESIGN_FEE = 30; // one-time, "design it for me"
const SHIPPING_FEE = 18; // flat, UPS Ground

type BoothKey = 'inside' | 'outside';
const BOOTHS: { key: BoothKey; short: string; value: string; label: string; img: string }[] = [
  { key: 'inside', short: 'Inside the case', value: 'Inside-the-case (banner slides into the tower body)', label: 'Banner goes inside the case', img: '/images/booth-inside-case.png' },
  { key: 'outside', short: 'Slides in from outside', value: 'Outside slide-in (banner slides into an external sleeve)', label: 'Banner slides in from outside', img: '/images/booth-outside-slide.png' },
];
const LAMINATE_FEE = 14; // per banner
const RUSH_FEE = 35; // flat

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};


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
  const [fulfillment, setFulfillment] = useState('');
  const [rush, setRush] = useState('');
  const [booths, setBooths] = useState<Record<BoothKey, boolean>>({ inside: false, outside: false });
  const [counts, setCounts] = useState<Record<BoothKey, { qty: number; lam: number }>>({
    inside: { qty: 1, lam: 1 },
    outside: { qty: 1, lam: 1 },
  });
  const chosen = BOOTHS.filter((b) => booths[b.key]);
  const paperCount = chosen.reduce((sum, b) => sum + counts[b.key].qty - counts[b.key].lam, 0);
  const lamCount = chosen.reduce((sum, b) => sum + counts[b.key].lam, 0);
  const bannerCount = paperCount + lamCount;
  const setQty = (key: BoothKey, value: string) =>
    setCounts((c) => {
      const qty = Math.min(20, Math.max(1, Number(value) || 1));
      return { ...c, [key]: { qty, lam: Math.min(c[key].lam, qty) } };
    });
  const setLam = (key: BoothKey, value: string) =>
    setCounts((c) => ({ ...c, [key]: { ...c[key], lam: Math.min(c[key].qty, Math.max(0, Number(value) || 0)) } }));
  const boothSummary = chosen.map((b) => `${b.short}: ${counts[b.key].qty} banner${counts[b.key].qty === 1 ? '' : 's'}, ${counts[b.key].lam} laminated`).join(' / ');
  const [fileName, setFileName] = useState('');
  const [logoName, setLogoName] = useState('');
  const [inspoCount, setInspoCount] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [payment, setPayment] = useState<{ cash: number; card: number; url: string | null } | null>(null);
  const [returned] = useState(() => {
    const q = new URLSearchParams(window.location.search);
    return q.get('paid') ? 'paid' : q.get('canceled') ? 'canceled' : '';
  });
  const [returnedTotal] = useState(() => Number(new URLSearchParams(window.location.search).get('total')) || 0);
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

  useEffect(() => {
    if (payment || returned) {
      setTimeout(() => document.getElementById(payment ? 'itm-pay' : 'itm-return')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    }
  }, [payment, returned]);

  const isCustom = design === 'custom';
  const isOwn = design === 'own';
  const isShipping = fulfillment === 'ship';
  const isRush = rush === 'yes';

  const total = useMemo(() => {
    const banners = BASE_PRICE * bannerCount + LAMINATE_FEE * lamCount;
    const designAdd = isCustom ? DESIGN_FEE : 0;
    const rushAdd = isRush ? RUSH_FEE : 0;
    const shipAdd = isShipping ? SHIPPING_FEE : 0;
    return designAdd + banners + rushAdd + shipAdd;
  }, [bannerCount, lamCount, isCustom, isRush, isShipping]);
  const cardTotal = Math.round(((total + 0.3) / 0.971) * 100) / 100;

  const priceNote = [
    isShipping ? `includes $${SHIPPING_FEE} fast 3 to 5 day shipping` : fulfillment === 'pickup' ? 'no shipping, pickup' : `+ $${SHIPPING_FEE} if shipped`,
    isRush ? '· rush included' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (chosen.length === 0) {
      setStatus({ kind: 'err', msg: 'Choose which photobooth the banner is for.' });
      return;
    }
    if (bannerCount < 1) {
      setStatus({ kind: 'err', msg: 'Add at least one banner, paper or laminated.' });
      return;
    }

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
        const order = {
          name: String(fd.get('Name') || ''),
          email: String(fd.get('Email') || ''),
          phone: String(fd.get('Phone') || ''),
          booth: boothSummary,
          items: chosen.map((b) => ({ style: b.key, paper: counts[b.key].qty - counts[b.key].lam, laminated: counts[b.key].lam })),
          design,
          fulfillment,
          rush,
        };
        setStatus({ kind: 'sending', msg: 'Getting your payment ready…' });
        let url: string | null = null;
        let cash = total;
        let card = cardTotal;
        try {
          const pr = await fetch('/api/create-checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order),
          });
          const pd = await pr.json();
          if (pr.ok && pd.url) {
            url = pd.url;
            cash = pd.cash;
            card = pd.card;
          }
        } catch {
          /* card checkout unavailable, Cash App and Zelle still shown */
        }
        setPayment({ cash, card, url });
        setStatus({ kind: 'ok', msg: '' });
        formRef.current?.reset();
        setDesign('');
        setFulfillment('');
        setRush('');
        setBooths({ inside: false, outside: false });
        setCounts({ inside: { qty: 1, lam: 1 }, outside: { qty: 1, lam: 1 } });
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
                finish if you want to reuse it. Pick it up the same day in Atlanta, or get fast shipping that arrives in 3 to 5 business days.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a href="#order" className="btn-primary">Start Your Order</a>
                <Link to="/contact" className="btn-secondary">Ask a Question</Link>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {['Fast 3 to 5 day shipping', 'Upload your own or we design it', 'Paper or laminated', 'Same-day pickup in Atlanta'].map((item) => (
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
                Tell us the details, see your exact total as you go, and pay to reserve your spot in the next print batch.
                Every banner is printed to order and made to fit your booth.
              </p>
              <ul className="space-y-4">
                {[
                  'Fade-resistant ink on 36 lb. bond paper',
                  'Laminate option for reuse',
                  'Fast shipping, arrives in 3 to 5 business days',
                  'Same-day pickup in Atlanta',
                  'Proof before printing on custom designs',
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
                <label className={labelClass}>Which photobooth is it for?</label>
                <p className="-mt-1 mb-3 text-xs text-gray-400">Ordering for both styles? Select both.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BOOTHS.map((opt) => (
                    <label
                      key={opt.key}
                      className="flex flex-col rounded-xl border border-gray-200 cursor-pointer transition hover:border-primary-pink has-[:checked]:border-primary-pink has-[:checked]:bg-primary-pink/5 overflow-hidden"
                    >
                      <img src={opt.img} alt={opt.label} className="w-full h-40 object-contain bg-gray-50 p-3" />
                      <div className="flex items-start gap-3 p-4">
                        <input
                          type="checkbox"
                          checked={booths[opt.key]}
                          onChange={(e) => setBooths((b) => ({ ...b, [opt.key]: e.target.checked }))}
                          className="mt-0.5 h-4 w-4 accent-primary-pink"
                        />
                        <span className="text-sm font-semibold text-ink">{opt.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
                <input type="hidden" name="Photobooth type" value={chosen.map((b) => b.value).join(' + ')} />
              </div>

              {/* Print options */}
              <SectionHeading>Print Options</SectionHeading>
              {chosen.length === 0 ? (
                <p className="text-sm text-gray-400">Choose your booth above to pick how many banners you need.</p>
              ) : (
                <div className="space-y-4">
                  {chosen.map((b) => (
                    <div key={b.key} className={chosen.length > 1 ? 'rounded-xl border border-gray-100 p-4' : ''}>
                      {chosen.length > 1 && <p className="mb-3 text-sm font-bold text-ink">{b.short}</p>}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor={`itm-qty-${b.key}`} className={labelClass}>How many banners?</label>
                          <input
                            id={`itm-qty-${b.key}`}
                            type="number"
                            min={1}
                            max={20}
                            value={counts[b.key].qty}
                            onChange={(e) => setQty(b.key, e.target.value)}
                            className={inputClass}
                          />
                          <p className="mt-1 text-xs text-gray-400">${BASE_PRICE} each, printed on fade-resistant paper</p>
                        </div>
                        <div>
                          <label htmlFor={`itm-lam-${b.key}`} className={labelClass}>Laminate them?</label>
                          <select
                            id={`itm-lam-${b.key}`}
                            value={counts[b.key].lam}
                            onChange={(e) => setLam(b.key, e.target.value)}
                            className={inputClass}
                          >
                            <option value={0}>No lamination, paper only</option>
                            {Array.from({ length: counts[b.key].qty }, (_, i) => i + 1).map((n) => (
                              <option key={n} value={n}>
                                {counts[b.key].qty === 1
                                  ? `Yes, laminate it (+$${LAMINATE_FEE})`
                                  : n === counts[b.key].qty
                                    ? `Laminate all ${n} (+$${LAMINATE_FEE * n})`
                                    : `Laminate ${n} of ${counts[b.key].qty} (+$${LAMINATE_FEE * n})`}
                              </option>
                            ))}
                          </select>
                          <p className="mt-1 text-xs text-gray-400">Durable and reusable, +${LAMINATE_FEE} per banner</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <input type="hidden" name="Banners" value={boothSummary} />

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
                  <option value="ship">Fast shipping (arrives in 3 to 5 business days)</option>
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
                  { name: 'Approval — proof', text: 'I understand that if you design my banner, production will not begin until I approve the proof.' },
                  { name: 'Approval — color', text: 'I understand colors may vary slightly from what I see on my screen.' },
                ].map((item) => (
                  <label key={item.name} className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" name={item.name} value="Agreed" required className="mt-1 h-5 w-5 accent-primary-pink flex-shrink-0" />
                    <span className="text-sm text-gray-700">{item.text}</span>
                  </label>
                ))}
              </div>

              <input type="hidden" name="Estimated total" value={`$${total} (card $${cardTotal.toFixed(2)})`} />
              <input type="hidden" name="Payment status" value="Sent to checkout, check Stripe, Cash App or Zelle" />

              {/* Live price */}
              <div className="flex items-center justify-between rounded-xl bg-blush px-5 py-4">
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gray-500">Estimated total</span>
                  {priceNote && <span className="text-xs text-gray-400">{priceNote}</span>}
                </div>
                <div className="text-right">
                  {bannerCount > 0 ? (
                    <>
                      <strong className="block text-2xl font-display text-ink">${total}</strong>
                      <span className="text-xs text-gray-400">Cash App or Zelle · ${cardTotal.toFixed(2)} by card</span>
                    </>
                  ) : (
                    <span className="text-sm text-gray-400">Pick your booth to see your total</span>
                  )}
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-500 mb-4">
                  After you submit, you'll pay to reserve your spot in the next print batch.
                  {isCustom ? ' Your design proof comes next, and your banner prints once you approve it.' : ''}
                </p>
                <button type="submit" className="btn-primary w-full" disabled={status.kind === 'sending'}>
                  {status.kind === 'sending' ? 'Sending…' : 'Submit Order'}
                </button>
              </div>

              {status.kind === 'err' && (
                <p role="status" className="text-center text-sm font-medium text-red-500">
                  {status.msg}
                </p>
              )}

              {status.kind === 'ok' && payment && (
                <div id="itm-pay" role="status" className="rounded-2xl border-2 border-primary-pink bg-primary-pink/5 p-6 text-center space-y-4">
                  <p className="text-lg font-semibold text-ink">Order received. One last step: payment.</p>
                  <p className="text-sm text-gray-600">
                    Your total is <strong>${payment.cash}</strong> with Cash App or Zelle, or{' '}
                    <strong>${payment.card.toFixed(2)}</strong> by card. Your banner goes into the next print batch as soon as
                    payment comes through.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    {payment.url && (
                      <a href={payment.url} className="btn-primary">
                        Pay ${payment.card.toFixed(2)} by card
                      </a>
                    )}
                    <a href={`https://cash.app/$MomentCreativeLLC/${payment.cash}`} target="_blank" rel="noreferrer" className="btn-primary">
                      Pay ${payment.cash} with Cash App
                    </a>
                  </div>
                  <p className="text-xs text-gray-500">
                    Zelle works too: qmekaila@gmail.com. Put your name in the note.
                    {payment.url ? '' : " Want to pay by card? We'll text you a card link."}
                  </p>
                </div>
              )}

              {returned === 'paid' && (
                <p id="itm-return" role="status" className="text-center text-sm font-medium text-green-600">
                  Payment received, thank you! Your banner is in the next print batch. Watch your email for updates.
                </p>
              )}
              {returned === 'canceled' && (
                <p id="itm-return" role="status" className="text-center text-sm font-medium text-gray-600">
                  Your order is saved, but the card payment wasn't finished.
                  {returnedTotal ? (
                    <>
                      {' '}You can pay ${returnedTotal}{' '}
                      <a href={`https://cash.app/$MomentCreativeLLC/${returnedTotal}`} className="text-primary-pink font-semibold hover:underline">
                        with Cash App
                      </a>{' '}
                      or by Zelle to qmekaila@gmail.com.
                    </>
                  ) : (
                    ' Email inmomentatl@gmail.com and we will send you a payment link.'
                  )}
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
