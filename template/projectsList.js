'use client';
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaWordpress,
  FaFigma,
  FaDatabase,
} from 'react-icons/fa';

import {
  SiTailwindcss,
  SiNextdotjs,
  SiGit,
  SiJavascript,
  SiMysql,
} from 'react-icons/si';

export const techIcons = {
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  React: FaReact,
  JavaScript: SiJavascript,
  Tailwind: SiTailwindcss,
  'Next.js': SiNextdotjs,
  Bootstrap: FaBootstrap,
  Git: SiGit,
  WordPress: FaWordpress,
  Figma: FaFigma,
  MySQL: SiMysql,
  Database: FaDatabase,
};

export const techColors = {
  HTML: '#E44D26',
  CSS: '#1572B6',
  JavaScript: '#F7DF1E',
  React: '#61DAFB',
  'Next.js': '#ffffff',
  Tailwind: '#38BDF8',
  Bootstrap: '#7E13F8',
  Git: '#F05032',
  Database: '#FF7262',
  MySQL: '#005D85',
  WordPress: '#21759B',
  Figma: '#FF7262',
};

export const projectsList = [
  {
    id: 1,
    title: 'projects.food.title',
    description: 'projects.food.description',
    images: ['/image/portfolio/food.png'],
    technologies: ['Next.js', 'CSS Module'],
    link: 'https://github.com/miladrezaei/Food-Project',
  },
  {
    id: 2,
    title: 'projects.car.title',
    description: 'projects.car.description',
    images: ['/image/portfolio/cars.png'],
    technologies: ['Next.js', 'CSS Module', 'SSG', 'SSR'],
    link: '/image/portfolio/cars.png',
  },
  {
    id: 3,
    title: 'projects.apple.title',
    description: 'projects.apple.description',
    images: ['/image/portfolio/apple-store.png'],
    technologies: ['Next.js', 'JavaScript', 'Framer Motion'],
    link: '/image/portfolio/apple-store.png',
  },
  {
    id: 4,
    title: 'projects.crypto.title',
    description: 'projects.crypto.description',
    images: ['/image/portfolio/cripto-app.png'],
    technologies: ['JavaScript', 'React', 'Recharts'],
    link: 'https://github.com/miladrezaei/Crypto-App',
  },
  {
    id: 8,
    title: 'projects.store.title',
    description: 'projects.store.description',
    images: ['/image/portfolio/Apple-Store1.png'],
    technologies: ['HTML', 'CSS', 'Tailwind'],
    link: 'https://github.com/miladrezaei/Apple-Store',
  },
];
