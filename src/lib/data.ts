import { Github, Linkedin, Code } from 'lucide-react';

export const projects = [
  {
    id: 'project-1',
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce website with features like product catalog, shopping cart, user authentication, and a checkout process. Built with the MERN stack and integrated with Stripe for payments.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    imageId: 'project-1',
  },
  {
    id: 'project-2',
    title: 'Task Management App',
    description: 'A responsive task management application that allows users to create, organize, and track their tasks. Features include drag-and-drop functionality, due dates, and priority levels.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    imageId: 'project-2',
  },
  {
    id: 'project-3',
    title: 'Portfolio Website',
    description: 'The very portfolio you are looking at. A responsive and modern personal website built with Next.js and Tailwind CSS, featuring AI-powered content generation.',
    techStack: ['Next.js', 'Genkit AI', 'Tailwind CSS', 'Shadcn/ui'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    imageId: 'project-3',
  },
];

export const skills = {
  frontend: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Redux', 'Tailwind CSS'],
  backend: ['Node.js', 'Express.js', 'Python', 'Flask'],
  databases: ['MongoDB', 'PostgreSQL', 'Firebase', 'MySQL'],
  devops: ['Docker', 'Git', 'GitHub Actions', 'Vercel'],
  ai: ['Genkit', 'Gemini API', 'LangChain'],
};

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export const socialLinks = [
  { name: 'GitHub', href: 'https://github.com', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
];
