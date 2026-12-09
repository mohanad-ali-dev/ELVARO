export const site = {
  name: 'ÉLVARO',
  tagline: 'ELEVATE YOUR EVERYDAY.',
  description:
    'A frontend demonstration store for ÉLVARO — premium contemporary fashion shaped by quiet luxury, editorial imagery and modern minimalism.',
  email: 'mohanad.ali.adam123@gmail.com',
  phone: '+249933087778',
  phoneDisplay: '+249 933 087 778',
  whatsapp: 'https://wa.me/249933087778',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/mohanad.ali.adam', handle: '@mohanad.ali.adam' },
    { label: 'Facebook', href: 'https://facebook.com/mohanad.ali.adam', handle: 'mohanad.ali.adam' },
    { label: 'Threads', href: 'https://threads.net/@mohanad.ali.adam', handle: '@mohanad.ali.adam' },
    { label: 'X', href: 'https://x.com/mohanad.ali.adam', handle: '@mohanad.ali.adam' },
    { label: 'TikTok', href: 'https://tiktok.com/@mohanad.ali.adam', handle: '@mohanad.ali.adam' },
  ],
  currency: 'USD',
  demoNotice:
    'ÉLVARO is a frontend demonstration store. No real orders, payments, deliveries or newsletter subscriptions are processed.',
}

export const demoCheckoutMessage =
  'This is a demonstration checkout. No payment is taken, no order is created and no goods are dispatched.'

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
