export type CarCondition = 'Brand New' | 'Foreign Used' | 'Locally Used';
export type Transmission = 'Automatic' | 'Manual';
export type FuelType = 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  /** Price in GHS (Ghanaian Cedi). */
  price: number;
  /** Mileage in kilometres. */
  mileage: number;
  condition: CarCondition;
  transmission: Transmission;
  fuel: FuelType;
  color: string;
  image: string;
  highlights: string[];
  featured?: boolean;
}

/**
 * Demo inventory. In production this is loaded from Supabase/Prisma and
 * editable from the admin dashboard.
 */
export const CARS: Car[] = [
  {
    id: 'toyota-camry-2020',
    make: 'Toyota',
    model: 'Camry SE',
    year: 2020,
    price: 285000,
    mileage: 42000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Pearl White',
    image:
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Leather interior', 'Reverse camera', 'Bluetooth + Apple CarPlay'],
    featured: true,
  },
  {
    id: 'honda-crv-2019',
    make: 'Honda',
    model: 'CR-V EX-L',
    year: 2019,
    price: 310000,
    mileage: 58000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Modern Steel',
    image:
      'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&w=1600&q=80',
    highlights: ['AWD', 'Sunroof', 'Heated seats'],
  },
  {
    id: 'mercedes-c300-2021',
    make: 'Mercedes-Benz',
    model: 'C-Class C300',
    year: 2021,
    price: 685000,
    mileage: 28000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Obsidian Black',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80',
    highlights: ['AMG Line', 'Burmester audio', 'Panoramic roof'],
    featured: true,
  },
  {
    id: 'toyota-rav4-2022',
    make: 'Toyota',
    model: 'RAV4 XLE Premium',
    year: 2022,
    price: 420000,
    mileage: 18500,
    condition: 'Brand New',
    transmission: 'Automatic',
    fuel: 'Hybrid',
    color: 'Magnetic Grey',
    image:
      'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Hybrid efficiency', '360° camera', 'Toyota Safety Sense 2.0'],
  },
  {
    id: 'honda-accord-2021',
    make: 'Honda',
    model: 'Accord Sport',
    year: 2021,
    price: 345000,
    mileage: 31000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Radiant Red',
    image:
      'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Turbocharged 2.0L', 'Wireless charging', 'Honda Sensing'],
  },
  {
    id: 'mercedes-gle-2020',
    make: 'Mercedes-Benz',
    model: 'GLE 450 4MATIC',
    year: 2020,
    price: 895000,
    mileage: 36000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuel: 'Petrol',
    color: 'Selenite Grey',
    image:
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80',
    highlights: ['7-seater luxury SUV', 'MBUX infotainment', 'Air suspension'],
    featured: true,
  },
];

export const MAKES = Array.from(new Set(CARS.map((c) => c.make))).sort();
export const YEARS = Array.from(new Set(CARS.map((c) => c.year))).sort(
  (a, b) => b - a,
);

export const PRICE_BUCKETS: Array<{
  id: string;
  label: string;
  min: number;
  max: number;
}> = [
  { id: 'any', label: 'Any price', min: 0, max: Number.POSITIVE_INFINITY },
  { id: 'u300', label: 'Under GHS 300,000', min: 0, max: 299_999 },
  { id: '300-500', label: 'GHS 300,000 – 500,000', min: 300_000, max: 500_000 },
  { id: '500-800', label: 'GHS 500,000 – 800,000', min: 500_001, max: 800_000 },
  { id: '800+', label: 'GHS 800,000 +', min: 800_001, max: Number.POSITIVE_INFINITY },
];

/** Format price as Ghanaian Cedi without trailing decimals. */
export function formatGhs(amount: number): string {
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatMileage(km: number): string {
  return `${new Intl.NumberFormat('en-GH').format(km)} km`;
}

export function carDisplayName(car: Car): string {
  return `${car.year} ${car.make} ${car.model}`;
}
