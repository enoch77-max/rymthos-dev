export type RouteView = 'home' | 'services' | 'builder' | 'business' | 'landing' | 'not-found';

export type LegalDoc = 'terms' | 'privacy';

export interface NavLink {
  label: string;
  href: string;
}
