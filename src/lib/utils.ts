import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=1200';

export const preloadImages = (urls: string[]) => {
  urls.forEach(url => {
    const img = new globalThis.Image();
    img.src = url;
  });
};

export const formatPhone = (phone: string) => {
  return phone.replace(/(\d{5})(\d{5})/, '$1 $2');
};
