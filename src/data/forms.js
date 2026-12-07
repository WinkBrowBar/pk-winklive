const SERVICE_OPTIONS = [
  'Brow Threading', 'Brow Waxing', 'Brow Tint', 'Keratin Brow Lamination', 'Brow Extensions',
  'Lash Lift', 'Lash Tint', 'Lash Extensions', 'Face Threading', 'Semi-Permanent Makeup', 'Not sure yet',
]

const AREAS = [
  'F-6', 'F-7', 'F-8', 'F-10', 'F-11', 'E-7', 'E-11', 'G-6', 'G-9', 'G-11', 'G-13',
  'I-8', 'DHA Islamabad', 'Bahria Town', 'Gulberg Greens', 'B-17', 'Rawalpindi', 'Other',
]

const BASE = [
  { name: 'firstName', label: 'First Name', type: 'text', required: true, autoComplete: 'given-name' },
  { name: 'lastName', label: 'Last Name', type: 'text', required: true, autoComplete: 'family-name' },
  { name: 'whatsapp', label: 'WhatsApp', type: 'tel', required: true, placeholder: '+92 3XX XXXXXXX', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
]

// `id` must match a key in FORMS inside apps-script/Code.gs
export const FORMS = [
  {
    id: 'vip',
    tab: 'VIP Access',
    title: 'Join our VIP List',
    blurb: 'Prebook before we open and get first access to appointments, launch offers and events.',
    submit: 'Join the VIP List',
    success: "You're on the list. We'll be in touch on WhatsApp before launch.",
    fields: [
      ...BASE,
      { name: 'service', label: 'Service of Interest', type: 'select', required: true, options: SERVICE_OPTIONS },
      { name: 'area', label: 'Residential Area', type: 'select', required: true, options: AREAS },
      {
        name: 'marketingConsent', type: 'checkbox', required: false,
        label: 'I agree to receive updates and offers from Wink Brow Bar via WhatsApp, SMS and email.',
      },
    ],
  },
  {
    id: 'careers',
    tab: 'Careers',
    title: 'Join our Team',
    blurb: 'We are hiring brow & lash artists and front-desk talent in Islamabad. Training by our New York team.',
    submit: 'Apply Now',
    success: 'Application received. Our team will review your CV and reach out.',
    fields: [
      ...BASE,
      { name: 'experience', label: 'Years of Experience', type: 'select', required: true, options: ['Less than 1', '1–2', '3–5', '5–10', '10+'] },
      { name: 'cv', label: 'CV Upload (PDF / DOC, max 5MB)', type: 'file', required: true, accept: '.pdf,.doc,.docx' },
    ],
  },
  {
    id: 'collab',
    tab: 'Collaborations',
    title: 'Partner with Us',
    blurb: 'Brands, creators and businesses — let’s build something together.',
    submit: 'Send Enquiry',
    success: 'Thank you. Our partnerships team will get back to you shortly.',
    fields: [
      ...BASE,
      {
        name: 'purchaseType', label: 'Type of Purchase', type: 'select', required: true,
        options: ['Influencer / Creator Collaboration', 'Brand Partnership', 'Corporate / Bulk Booking', 'Gift Cards', 'Event Booking', 'Other'],
      },
      { name: 'company', label: 'Company', type: 'text', required: false },
      { name: 'brand', label: 'Brand', type: 'text', required: false },
      { name: 'instagram', label: 'IG Handle', type: 'text', required: false, placeholder: '@' },
      { name: 'tiktok', label: 'TikTok Handle', type: 'text', required: false, placeholder: '@' },
    ],
  },
]