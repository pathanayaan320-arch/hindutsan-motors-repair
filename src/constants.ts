export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  details: string[];
}

export interface Problem {
  id: string;
  label: string;
  icon: string;
  priceHint: string;
}

export interface BookingState {
  problems: string[];
  bikeModel: string;
  note: string;
  date: string;
  time: string;
  name: string;
  phone: string;
}

export interface Settings {
  theme: 'dark' | 'light' | 'red';
  intensity: 'low' | 'medium' | 'high';
  viewMode: 'standard' | 'cinematic';
}

export const PROBLEMS: Problem[] = [
  { id: 'engine', label: 'Engine Problem', icon: 'Settings', priceHint: 'Diagnostic Req.' },
  { id: 'brake', label: 'Brake Issue', icon: 'ShieldAlert', priceHint: 'From ₹499' },
  { id: 'chain', label: 'Chain Noise', icon: 'Link', priceHint: 'From ₹299' },
  { id: 'oil', label: 'Oil Change', icon: 'Droplets', priceHint: 'Brand Dependent' },
  { id: 'electrical', label: 'Electrical Issue', icon: 'Zap', priceHint: 'From ₹599' },
  { id: 'full', label: 'Full Service', icon: 'Wrench', priceHint: 'Best Value' },
];

export const SERVICES: Service[] = [
  {
    id: 'engine',
    title: 'Precision Engine Tuning',
    description: 'Expert calibration for maximum output and longevity.',
    price: 'Starting from ₹4,999',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6V3Q0tondFoqowwj1E5eNikqyMFhe-_1xnw&s',
    details: ['Valve Clearance Adjustment', 'Fuel Injection Systems', 'Performance Mapping', 'Internal Health Audit']
  },
  {
    id: 'chassis',
    title: 'Chassis & Suspension',
    description: 'Bespoke handling setups for track and street dominance.',
    price: 'Starting from ₹2,499',
    image: 'https://media.licdn.com/dms/image/v2/D4E12AQEs-QpDLAB2Hg/article-cover_image-shrink_720_1280/B4EZxESAmHKoAY-/0/1770672098995?e=2147483647&v=beta&t=1teOvfOjWpphi6zJ4gWz8TTL2mcuPOZ36za8pPDRTxQ',
    details: ['Fork Seal Replacement', 'Shock Revalving', 'Frame Alignment', 'Race-spec Bushings']
  },
  {
    id: 'detailing',
    title: 'Luxury Aesthetics',
    description: 'Protect and showcase your motorcycle with obsession-level care.',
    price: 'Starting from ₹1,999',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop',
    details: ['Ceramic Coating', 'Paint Correction', 'Component Polishing', 'Matte Finish Preservation']
  },
  {
    id: 'diagnostics',
    title: 'Advanced Diagnostics',
    description: 'Using world-class tools to solve the most complex electrical issues.',
    price: 'Starting from ₹999',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlXKnWc5dQN_O51b6OIbYYX1yxaopPlOBmHA&s',
    details: ['ECU Scanning', 'Wiring Loom Testing', 'Sensor Calibration', 'Battery Health Optimization']
  }
];
