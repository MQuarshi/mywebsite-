// Vercel function: POST /api/create-checkout
// Creates a Stripe Checkout page for the exact banner order total.
// Needs STRIPE_SECRET_KEY in Vercel > Project > Settings > Environment Variables.

const PRICES = { banner: 45, lamination: 14, design: 30, shipping: 18, rush: 35 };
const SITE = 'https://inmomentphoto.com';

// The price is worked out here from the order choices, never taken from the browser,
// so nobody can edit the page and pay less.
export function priceOrder(o) {
  const n = (v) => Math.min(Math.max(parseInt(v, 10) || 0, 0), 20);
  const STYLE = { inside: 'Inside', outside: 'Outside' };
  let items = Array.isArray(o.items) ? o.items.filter((it) => STYLE[it.style]).slice(0, 2) : [];
  if (!items.length) items = [{ style: '', paper: o.paper, laminated: o.laminated }];
  items = items.map((it) => ({ label: STYLE[it.style] ? STYLE[it.style] + ' ' : '', paper: n(it.paper), laminated: n(it.laminated) }));
  if (items.every((it) => it.paper + it.laminated < 1)) items[0].laminated = 1;
  const custom = String(o.design || '') === 'custom';
  const ship = String(o.fulfillment || '') === 'ship';
  const rush = String(o.rush || '') === 'yes';
  const lines = [];
  for (const it of items) {
    if (it.paper) lines.push({ name: `${it.label}${it.label ? 'paper' : 'Paper'} banner x${it.paper}`, amount: PRICES.banner * it.paper });
    if (it.laminated) lines.push({ name: `${it.label}${it.label ? 'laminated' : 'Laminated'} banner x${it.laminated}`, amount: (PRICES.banner + PRICES.lamination) * it.laminated });
  }
  if (custom) lines.push({ name: 'Graphic design', amount: PRICES.design });
  if (ship) lines.push({ name: 'Fast shipping (about 3 business days)', amount: PRICES.shipping });
  if (rush) lines.push({ name: 'Rush order', amount: PRICES.rush });
  const cash = lines.reduce((s, l) => s + l.amount, 0);
  const card = Math.round(((cash + 0.3) / 0.971) * 100) / 100; // same formula as the invoices
  return { lines, cash, card, fee: Math.round((card - cash) * 100) / 100 };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.STRIPE_SECRET_KEY) return res.status(500).json({ error: 'Card payments are not set up yet.' });
  try {
    const order = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const p = priceOrder(order);
    const form = new URLSearchParams();
    form.append('mode', 'payment');
    form.append('success_url', `${SITE}/order-banner?paid=1`);
    form.append('cancel_url', `${SITE}/order-banner?canceled=1&total=${p.cash}`);
    if (order.email) form.append('customer_email', String(order.email).slice(0, 200));
    [...p.lines, { name: 'Card processing fee', amount: p.fee }].forEach((l, i) => {
      form.append(`line_items[${i}][quantity]`, '1');
      form.append(`line_items[${i}][price_data][currency]`, 'usd');
      form.append(`line_items[${i}][price_data][unit_amount]`, String(Math.round(l.amount * 100)));
      form.append(`line_items[${i}][price_data][product_data][name]`, l.name);
    });
    const meta = { name: order.name, phone: order.phone, booth: order.booth, fulfillment: order.fulfillment, cash_total: String(p.cash) };
    for (const [k, v] of Object.entries(meta)) if (v) form.append(`metadata[${k}]`, String(v).slice(0, 450));
    form.append('payment_intent_data[description]', `Banner order for ${String(order.name || 'customer').slice(0, 100)}`);

    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
    });
    const data = await r.json();
    if (!r.ok) throw new Error((data.error && data.error.message) || 'Stripe error');
    res.status(200).json({ url: data.url, cash: p.cash, card: p.card });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
