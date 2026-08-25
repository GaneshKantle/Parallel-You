/**
 * Relative estimated birth activity by country for visualization only.
 * Weights follow the public scale of recent annual births (UN WPP order of magnitude).
 * These are not people, not cities, and not live counts.
 */
export type BirthActivityPoint = {
  country: string;
  lat: number;
  lng: number;
  weight: number;
};

export const BIRTH_ACTIVITY: BirthActivityPoint[] = [
  { country: "India", lat: 22.35, lng: 78.96, weight: 1 },
  { country: "China", lat: 35.86, lng: 104.19, weight: 0.42 },
  { country: "Nigeria", lat: 9.08, lng: 8.68, weight: 0.32 },
  { country: "Pakistan", lat: 30.38, lng: 69.35, weight: 0.28 },
  { country: "Indonesia", lat: -0.79, lng: 113.92, weight: 0.2 },
  { country: "United States", lat: 39.83, lng: -98.58, weight: 0.16 },
  { country: "Ethiopia", lat: 9.15, lng: 40.49, weight: 0.16 },
  { country: "Brazil", lat: -14.24, lng: -51.93, weight: 0.14 },
  { country: "Bangladesh", lat: 23.68, lng: 90.36, weight: 0.14 },
  { country: "Democratic Republic of the Congo", lat: -4.04, lng: 21.76, weight: 0.16 },
  { country: "Egypt", lat: 26.82, lng: 30.8, weight: 0.12 },
  { country: "Mexico", lat: 23.63, lng: -102.55, weight: 0.1 },
  { country: "Philippines", lat: 12.88, lng: 121.77, weight: 0.1 },
  { country: "Vietnam", lat: 14.06, lng: 108.28, weight: 0.08 },
  { country: "Tanzania", lat: -6.37, lng: 34.89, weight: 0.1 },
  { country: "Russia", lat: 61.52, lng: 105.32, weight: 0.07 },
  { country: "Japan", lat: 36.2, lng: 138.25, weight: 0.04 },
  { country: "Germany", lat: 51.17, lng: 10.45, weight: 0.04 },
  { country: "Turkey", lat: 38.96, lng: 35.24, weight: 0.06 },
  { country: "Iran", lat: 32.43, lng: 53.69, weight: 0.06 },
  { country: "United Kingdom", lat: 55.38, lng: -3.44, weight: 0.04 },
  { country: "France", lat: 46.23, lng: 2.21, weight: 0.04 },
  { country: "Italy", lat: 41.87, lng: 12.57, weight: 0.03 },
  { country: "South Africa", lat: -30.56, lng: 22.94, weight: 0.06 },
  { country: "Kenya", lat: -0.02, lng: 37.91, weight: 0.08 },
  { country: "Uganda", lat: 1.37, lng: 32.29, weight: 0.08 },
  { country: "Sudan", lat: 12.86, lng: 30.22, weight: 0.07 },
  { country: "Afghanistan", lat: 33.94, lng: 67.71, weight: 0.07 },
  { country: "Colombia", lat: 4.57, lng: -74.3, weight: 0.04 },
  { country: "Argentina", lat: -38.42, lng: -63.62, weight: 0.03 },
  { country: "Australia", lat: -25.27, lng: 133.78, weight: 0.02 },
  { country: "Canada", lat: 56.13, lng: -106.35, weight: 0.02 },
  { country: "Spain", lat: 40.46, lng: -3.75, weight: 0.02 },
  { country: "Poland", lat: 51.92, lng: 19.15, weight: 0.02 },
  { country: "South Korea", lat: 35.91, lng: 127.77, weight: 0.02 },
  { country: "Thailand", lat: 15.87, lng: 100.99, weight: 0.03 },
  { country: "Myanmar", lat: 21.91, lng: 95.96, weight: 0.04 },
  { country: "Algeria", lat: 28.03, lng: 1.66, weight: 0.05 },
  { country: "Iraq", lat: 33.22, lng: 43.68, weight: 0.06 },
  { country: "Saudi Arabia", lat: 23.89, lng: 45.08, weight: 0.03 },
];
