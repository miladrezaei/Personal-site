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
    title: 'Food WebSite',
    description: 'Admin dashboard for managing products and orders',
    images: ['/image/portfolio/food.png'],
    technologies: ['Next.js', 'CSS Module'],
    link: 'https://example.com/project-1',
  },
  {
    id: 2,
    title: 'Cars website',
    description: 'Personal portfolio built with Next.js',
    images: ['/image/portfolio/cars.png'],
    technologies: ['Next.js', 'CSS Module', 'SSG', 'SSR'],
    link: 'https://example.com/project-2',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Personal portfolio built with Next.js',
    images: ['/image/portfolio/apple-store.png'],
    technologies: ['Next.js', 'JavaScript', 'Framer Motion'],
    link: 'https://example.com/project-2',
  },
  {
    id: 4,
    title: 'CriptoApp',
    description: 'Personal portfolio built with Next.js',
    images: ['/image/portfolio/cripto-app.png'],
    technologies: ['JavaScript', 'React', 'recharts'],
    link: 'https://example.com/project-2',
  },
  {
    id: 8,
    title: 'Shope WebSite',
    description: 'Admin dashboard for managing products and orders',
    images: ['/image/portfolio/apple-store1.png'],
    technologies: ['HTML', 'CSS', 'Tailwind'],
    link: 'https://example.com/project-1',
  },
];
