// types/index.ts
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  details: string;
}

export interface Project {
  id: number;
  title: string;
  location: string;
  client: string;
  services: string[];
  category: 'building' | 'road' | 'bridge' | 'airport' | 'dam' | 'irrigation';
  year: string;
}

export interface Testimonial {
  id: number;
  client: string;
  project: string;
  content: string;
  position: string;
}

export interface TeamMember {
  id: number;
  name: string;
  position: string;
  qualifications: string[];
  experience: string;
  image: string;
}

export interface Equipment {
  id: number;
  name: string;
  description: string;
  category: string;
  image: string;
}