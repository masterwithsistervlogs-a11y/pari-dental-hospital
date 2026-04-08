export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  benefits: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  treatment: string;
}

export interface AppointmentForm {
  name: string;
  phone: string;
  treatment: string;
  date: string;
  message: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}
