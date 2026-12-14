import { FaJava } from 'react-icons/fa';
import { SiAngular, SiClaude, SiCss, SiCursor, SiDocker, SiDotnet, SiFramer, SiGit, SiGithubactions, SiHtml5, SiJavascript, SiLaravel, SiLeaflet, SiNextdotjs, SiNodedotjs, SiOllama, SiPostgresql, SiPostman, SiPython, SiReact, SiSupabase, SiTailwindcss, SiTypescript, SiVercel } from 'react-icons/si';
import { VscAzure, VscVscode } from 'react-icons/vsc';
import { BiLogoVisualStudio } from 'react-icons/bi';
import { Antigravity } from './components/Icons.jsx';
import { TbBrandCSharp, TbBrandOpenai, TbCloudComputing, TbDatabase, TbSql } from 'react-icons/tb';

export const profile = {
    name: 'Kristiyan Hristov',
    shortName: 'Kris',
    role: 'Software Engineer',
    location: 'Gabrovo, Bulgaria',
    linkedin: 'https://www.linkedin.com/in/kristiyan-hristov-2575a5239/',
    github: 'https://github.com/KristiyanHristov04',
};

export const typedStrings = [
    'C#', '.NET', 'ASP.NET', 'EF Core', 'SQL', 'Java', 'Supabase', 'HTML', 'CSS', 'JavaScript',
    'TypeScript', 'React', 'Next.js', 'Angular', 'TailwindCSS', 'Docker', 'CI/CD Pipelines',
    'Cloud Infrastructure', 'Claude Code', 'Cursor', 'Codex',
];

// color = brand colour; dark = a lighter variant that stays legible on the dark theme.
// 'currentColor' follows the text colour (for black/white logos).
// filled = white glyph on a brand-coloured square (how the C#/.NET marks look).
export const stackGroups = [
    {
        label: 'Frontend',
        items: [
            { name: 'JavaScript', Icon: SiJavascript, color: '#d4b80a', dark: '#F7DF1E' },
            { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6', dark: '#5aa2ff' },
            { name: 'React', Icon: SiReact, color: '#0ea5c6', dark: '#61DAFB' },
            { name: 'Next.js', Icon: SiNextdotjs, color: 'currentColor' },
            { name: 'Angular', Icon: SiAngular, color: '#DD0031', dark: '#ff4f6e' },
            { name: 'HTML', Icon: SiHtml5, color: '#E34F26' },
            { name: 'CSS', Icon: SiCss, color: '#663399', dark: '#a77be0' },
            { name: 'TailwindCSS', Icon: SiTailwindcss, color: '#06B6D4', dark: '#38d3ee' },
            { name: 'Framer Motion', Icon: SiFramer, color: '#0055FF', dark: '#4d8bff' },
            { name: 'Leaflet', Icon: SiLeaflet, color: '#199900', dark: '#4cc93a' },
        ],
    },
    {
        label: 'Backend',
        items: [
            { name: 'C#', Icon: TbBrandCSharp, color: '#68217A', filled: true },
            { name: '.NET', Icon: SiDotnet, color: '#512BD4', filled: true },
            { name: 'EF Core', Icon: TbDatabase, color: '#6c4fd8', dark: '#a99bff' },
            { name: 'SQL', Icon: TbSql, color: '#CC2927', dark: '#ff6b67' },
            { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1', dark: '#6b8cff' },
            { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E', dark: '#7cc463' },
            { name: 'Python', Icon: SiPython, color: '#3776AB', dark: '#5a9fd4' },
            { name: 'Java', Icon: FaJava, color: '#E76F00', dark: '#f89820' },
            { name: 'Supabase', Icon: SiSupabase, color: '#2fa874', dark: '#3FCF8E' },
            { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
        ],
    },
    {
        label: 'DevOps',
        items: [
            { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
            { name: 'CI/CD', Icon: SiGithubactions, color: '#2088FF' },
            { name: 'Azure', Icon: VscAzure, color: '#0078D4', dark: '#3a9bff' },
            { name: 'Vercel', Icon: SiVercel, color: 'currentColor' },
            { name: 'Cloud', Icon: TbCloudComputing, color: '#4f5bd5', dark: '#8a96ff' },
            { name: 'Git', Icon: SiGit, color: '#F05032' },
        ],
    },
    {
        label: 'AI Tools',
        items: [
            { name: 'Claude Code', Icon: SiClaude, color: '#D97757' },
            { name: 'Cursor', Icon: SiCursor, color: 'currentColor' },
            { name: 'Codex', Icon: TbBrandOpenai, color: 'currentColor' },
            { name: 'Antigravity', Icon: Antigravity, color: 'currentColor' },
            { name: 'Ollama', Icon: SiOllama, color: 'currentColor' },
        ],
    },
    {
        label: 'Dev Tools',
        items: [
            { name: 'VS Code', Icon: VscVscode, color: '#007ACC', dark: '#3aa0ff' },
            { name: 'Visual Studio', Icon: BiLogoVisualStudio, color: '#5C2D91', dark: '#a074e0' },
            { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
        ],
    },
];

export const certificates = [
    { title: 'ReactJS', image: '/images/reactjs.jpg', slug: 'reactjs', url: 'https://softuni.bg/certificates/details/242161/35f92b0f' },
    { title: 'C# Full-Stack Diploma', image: '/images/diploma.jpg', slug: 'diploma', url: 'https://softuni.bg/certificates/details/250268/f95e9ec9' },
    { title: 'Containers & Cloud', image: '/images/containers-and-cloud.jpg', slug: 'containers-and-cloud', url: 'https://softuni.bg/certificates/details/249637/6042dcde' },
];

export const projects = [
    {
        name: 'Parlamentarni-izbori.bg',
        description: 'Interactive map of the Bulgarian parliamentary election results, explorable by party, municipality and polling station for every settlement in the country and abroad, across multiple election dates.',
        tags: ['React', 'Python', 'Leaflet', 'OpenStreetMap'],
        categories: ['Frontend'],
        live: 'https://parlamentarni-izbori.bg/',
        image: '/images/parlamentarni-izbori4.png',
        featured: true,
    },
    {
        name: 'Ethos',
        description: 'Landing site for a community platform for Ethereum enthusiasts, builders and traders: fully branded spaces with discussions, research, events and members, plus pricing, blog and a live ETH price ticker.',
        tags: ['React'],
        categories: ['Frontend'],
        live: 'https://ethos-smoky.vercel.app/',
        image: '/images/ethos.png',
        featured: true,
    },
    {
        name: 'Social Media',
        description: 'A social media platform built with ASP.NET Core for posting, reporting, chatting and sharing announcements, with built-in moderation and role management.',
        tags: ['ASP.NET Core', 'MVC', 'C#'],
        categories: ['.NET'],
        code: 'https://github.com/KristiyanHristov04/SocialMedia-ASP.NET-Core-MVC',
        image: '/images/social-media-card.jpg',
        imagePosition: 'left center',
    },
    {
        name: 'AI Campaigns',
        description: 'AI-powered marketing campaign generator: paste a business URL and Google Gemini analyses it and generates tailored ad images and copy, in English or Bulgarian, in multiple styles and aspect ratios.',
        tags: ['ASP.NET Core', 'Web API', 'React', 'TypeScript', 'Gemini AI'],
        categories: ['.NET', 'Frontend'],
        code: 'https://github.com/KristiyanHristov04/AI-Campaigns',
        image: '/images/ai-campaigns-card.jpg',
        imagePosition: 'center',
    },
    {
        name: 'MusicApp',
        description: 'A modern React + Supabase app for managing and exploring your favourite music and artists.',
        tags: ['React', 'Supabase'],
        categories: ['Frontend'],
        code: 'https://github.com/KristiyanHristov04/ReactMusicApp',
        live: 'https://react-music-app-delta.vercel.app/',
        // widened copy of the square app icon so it shows whole in the 16:10 card
        image: '/images/musicapp-card.png',
        imagePosition: 'center',
    },
    {
        name: 'Car Renting System',
        description: 'Web application made with ASP.NET Core MVC that fully incorporates all CRUD operations.',
        tags: ['ASP.NET MVC', 'C#', 'CRUD'],
        categories: ['.NET'],
        code: 'https://github.com/KristiyanHristov04/CarRentingSystem-ASP.NET-MVC?tab=readme-ov-file',
        image: '/images/car-renting-system-mvc-image.jpg',
    },
    {
        name: 'Burger&Sweets',
        description: 'Website for a burger and dessert restaurant in Veliko Tarnovo: a bold animated hero, a tabbed menu of burgers, sides and desserts, delivery links to Glovo and Wolt, and location and contact details.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Lenis'],
        categories: ['Frontend'],
        live: 'https://burger-sweets.vercel.app/',
        image: '/images/burger-sweets.jpg',
        imagePosition: 'center',
    },
    {
        name: 'Weather App',
        description: 'Desktop weather application using the OpenWeather API, made with Windows Forms (.NET 6).',
        tags: ['WinForms', '.NET 6', 'REST API'],
        categories: ['.NET'],
        code: 'https://github.com/KristiyanHristov04/WeatherApp?tab=readme-ov-file',
        image: '/images/weather-app.png',
        imagePosition: 'center 5%',
    },
    {
        name: 'Coding Trivia',
        description: 'Quiz website featuring questions about the C# and JavaScript programming languages.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        categories: ['Frontend'],
        code: 'https://github.com/KristiyanHristov04/CodingTrivia',
        live: 'https://codingtrivia2023.netlify.app/',
        image: '/images/coding-trivia.png',
    },
    {
        name: 'Movies',
        description: 'Laravel app built with Breeze where users manage their own movies. Includes CRUD, pagination, sorting and filtering.',
        tags: ['Laravel', 'PHP', 'Breeze'],
        categories: ['Other'],
        code: 'https://github.com/KristiyanHristov04/Movies-Laravel/tree/main',
        image: '/images/movies.png',
    },
    {
        name: 'Portfolio',
        description: 'The site you are looking at - designed and built with React.',
        tags: ['React', 'CSS'],
        categories: ['Frontend'],
        code: 'https://github.com/KristiyanHristov04/Portfolio',
        live: 'https://portfolio-kristiyanhristov.netlify.app/',
        image: '/images/portfolio-card.jpg',
        imagePosition: 'center',
    },
];
