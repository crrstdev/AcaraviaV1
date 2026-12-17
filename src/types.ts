export interface Service {
  id: string;
  name: string;
  shortDesc: string;
  description: string;
  coverImage: string;
  startingPrice: string;
  features: string[];
}

export interface PackageItem {
  id: string;
  name: string;
  price: string;
  badge: string;
  popular: boolean;
  items: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  client: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  instagram: string;
}

export interface Booking {
  id: string;
  clientName: string;
  whatsapp: string;
  email: string;
  service: string;
  packageName: string;
  date: string;
  time: string;
  location: string;
  status: 'Pending' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';
  totalPrice: string;
  notes: string;
  createdAt: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  service: string;
  date: string;
  location: string;
  message: string;
  createdAt: string;
}

export interface Settings {
  whatsappNumber: string;
  officeAddress: string;
  email: string;
  instagram: string;
  mapEmbedUrl: string;
}

export interface AppData {
  services: Service[];
  packages: PackageItem[];
  gallery: GalleryItem[];
  team: TeamMember[];
  bookings: Booking[];
  messages: Message[];
  settings: Settings;
}
