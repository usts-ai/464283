export interface Developer {
  id: number;
  name: string;
  avatar: string;
  status: 'Disponible' | 'Partiellement disponible' | 'Non disponible';
  yearsOfExperience: number;
  shortBio: string;
  skills: string[];
  rating: number;
  reviewCount: number;
  hourlyRate?: number;
  location?: string;
}

export interface TechStackItem {
  name: string;
  icon: string;
  color: string;
}

export interface Statistic {
  value: string | number;
  label: string;
  icon: string;
}

export const developers: Developer[] = [
  {
    id: 1,
    name: 'Sophie Martin',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'Disponible',
    yearsOfExperience: 5,
    shortBio: 'Spécialiste React Native avec expertise en UI/UX et animations fluides.',
    skills: ['React Native', 'TypeScript', 'Redux', 'Animations', 'UI/UX'],
    rating: 4.9,
    reviewCount: 28,
    hourlyRate: 85,
    location: 'Paris, France'
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'Partiellement disponible',
    yearsOfExperience: 7,
    shortBio: 'Expert Flutter et Dart, spécialisé dans les applications performantes multi-plateformes.',
    skills: ['Flutter', 'Dart', 'Firebase', 'BLoC Pattern', 'Animations'],
    rating: 4.7,
    reviewCount: 32,
    hourlyRate: 90,
    location: 'Lyon, France'
  },
  {
    id: 3,
    name: 'Émilie Leroux',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'Disponible',
    yearsOfExperience: 4,
    shortBio: 'Développeuse iOS native avec expertise en Swift et SwiftUI.',
    skills: ['Swift', 'SwiftUI', 'Core Data', 'ARKit', 'XCTest'],
    rating: 4.8,
    reviewCount: 19,
    hourlyRate: 95,
    location: 'Bordeaux, France'
  },
  {
    id: 4,
    name: 'Nicolas Bernard',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'Non disponible',
    yearsOfExperience: 8,
    shortBio: 'Développeur Android avec expertise en Kotlin et Jetpack Compose.',
    skills: ['Kotlin', 'Java', 'Jetpack Compose', 'MVVM', 'Room'],
    rating: 4.9,
    reviewCount: 45,
    hourlyRate: 88,
    location: 'Marseille, France'
  },
  {
    id: 5,
    name: 'Julie Moreau',
    avatar: 'https://images.pexels.com/photos/3771807/pexels-photo-3771807.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'Disponible',
    yearsOfExperience: 6,
    shortBio: 'Développeuse full-stack mobile avec expertise en React Native et Node.js.',
    skills: ['React Native', 'Node.js', 'MongoDB', 'GraphQL', 'AWS'],
    rating: 4.6,
    reviewCount: 31,
    hourlyRate: 80,
    location: 'Toulouse, France'
  },
  {
    id: 6,
    name: 'Alexandre Petit',
    avatar: 'https://images.pexels.com/photos/845457/pexels-photo-845457.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    status: 'Partiellement disponible',
    yearsOfExperience: 5,
    shortBio: 'Développeur mobile React Native avec spécialisation en sécurité et cryptographie.',
    skills: ['React Native', 'Cryptographie', 'Biométrie', 'OAuth', 'JWT'],
    rating: 4.7,
    reviewCount: 23,
    hourlyRate: 92,
    location: 'Nantes, France'
  }
];

export const featuredDeveloper: Developer = {
  id: 7,
  name: 'Camille Rousseau',
  avatar: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  status: 'Disponible',
  yearsOfExperience: 9,
  shortBio: 'Experte en développement mobile multi-plateforme avec une solide expérience dans la création d\'applications hautes performances pour les startups et les grandes entreprises.',
  skills: ['React Native', 'Flutter', 'TypeScript', 'Swift', 'Kotlin', 'Firebase', 'AWS Amplify', 'GraphQL', 'Redux', 'MobX'],
  rating: 5.0,
  reviewCount: 52,
  hourlyRate: 110,
  location: 'Paris, France'
};

export const techStackItems: TechStackItem[] = [
  { name: 'React Native', icon: '⚛️', color: '#61DAFB' },
  { name: 'Flutter', icon: '🦋', color: '#02569B' },
  { name: 'Swift', icon: '🐦', color: '#F05138' },
  { name: 'Kotlin', icon: '🧩', color: '#7F52FF' },
  { name: 'Firebase', icon: '🔥', color: '#FFCA28' },
  { name: 'TypeScript', icon: '📘', color: '#3178C6' },
  { name: 'GraphQL', icon: '📊', color: '#E535AB' },
  { name: 'Node.js', icon: '🟢', color: '#339933' }
];

export const statistics: Statistic[] = [
  { value: '250+', label: 'Développeurs qualifiés', icon: 'M12 14l9-5-9-5-9 5 9 5z' },
  { value: '95%', label: 'Taux de satisfaction client', icon: 'M12 14l9-5-9-5-9 5 9 5z' },
  { value: '120+', label: 'Projets complétés avec succès', icon: 'M12 14l9-5-9-5-9 5 9 5z' },
  { value: '48h', label: 'Temps de réponse moyen', icon: 'M12 14l9-5-9-5-9 5 9 5z' }
];
