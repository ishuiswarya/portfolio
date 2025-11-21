import React from 'react';
import { Briefcase, User, Mail, Zap, ChevronRight } from 'lucide-react';
  import project1 from "../src/assets/Project1.png";
  import project2 from "../src/assets/Project2.png";
  import project3 from "../src/assets/Project3.png";
// --- Placeholder Data ---
const projects = [
  {
    title: "DOCTOR APPOINTMENT BOOKING",
    description: "Full-stack MERN app with JWT auth, role-based access (patient/doctor/admin), and real-time appointment management",
    image:project1,
    demo: "https://prescriptoin.netlify.app/ ",
  },
  {
    title: "CAR RENTAL BOOKING APPLICATION",
    description: "Built a MERN car rental platform with JWT auth, real-time availability, and ImageKit uploads.Added user features for browsing cars, managing profiles, and booking rentals (COD).",
    image:project2,
    demo: "https://carrentalbook.netlify.app",
  },
  {
    title: "INCOME EXPENSE CALCULATOR",
    description: "Built a fully responsive personal finance tool using HTML, CSS, and JavaScript  Featuring full CRUD operations with local Storage support for seamless data persistence.",
     image:project3,
    demo: "https://todoaaps.netlify.app/",

  },
];

// Custom Tailwind Configuration (Simulating the Elegant Dark/Gold Theme)
// Note: In a real app, this would go into tailwind.config.js, but for this single file,
// we're relying on the defined colors in the classes below.
const colors = {
  'dark-navy': '#10141D',
  'charcoal': '#1A202C',
  'gold': '#D4AF37', // Gold accent color
  'light-gold': '#F0E68C',
};


const Header = () => (
  <header className="sticky top-0 z-50 bg-dark-navy/95 backdrop-blur-sm border-b border-gray-700/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      
    <h1 className="text-xl font-bold text-light-gold tracking-widest uppercase">
      <a href="#" className="hover:text-gold transition-colors">
        IsWARYA S
      </a>
    </h1>

      <nav className="hidden md:flex space-x-8 items-center">
        {['HOME', 'ABOUT', 'PROJECTS', 'SKILLS', 'CONTACT'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium text-gray-300 hover:text-gold transition-colors tracking-wide uppercase group relative pb-1"
          >
            {item}
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
          </a>
        ))}

        {/* Resume Button */}
        <a
          href="https://drive.google.com/file/d/1yTip_D8TM2Vr3gadB-ZZmItlkxVUFz86/view"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-gold text-dark-navy font-semibold rounded-full border border-gold hover:bg-light-gold transition-all shadow-gold/30 text-sm uppercase tracking-wide"
        >
          Resume
        </a>
      </nav>

    </div>
  </header>
);


const HeroSection = () => (
  <section id="home" className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
    {/* Subtle Background Overlay Image/Texture - Placeholder */}
    <div 
        className="absolute inset-0 bg-cover bg-center opacity-30" 
        style={{backgroundImage: "url('https://placehold.co/1920x1080/0B0F19/0B0F19?text=City+Silhouette')"}} 
    >
        <div className="absolute inset-0 bg-dark-navy opacity-70"></div>
    </div>
    
    <div className="relative z-10 p-6 max-w-4xl">
      <p className="text-lg sm:text-xl text-gray-400 font-serif tracking-widest mb-4">
        FULLSTACK DEVELOPER
      </p>
      <h2 className="text-6xl sm:text-8xl lg:text-[100px] font-serif font-bold text-light-gold mb-6 leading-tight tracking-tighter" style={{ textShadow: '0 0 10px rgba(212, 175, 55, 0.3)' }}>
        ISWARYA S
      </h2>
      <a 
        href="#projects" 
        className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-dark-navy bg-gold border border-transparent rounded-full hover:bg-light-gold transition-all duration-300 shadow-lg shadow-gold/30 uppercase tracking-wider"
      >
        View My Work <ChevronRight className="ml-2 w-5 h-5" />
      </a>
    </div>
  </section>
);


const AboutSection = () => (
  <section id="about" className="py-20 bg-charcoal">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h3 className="text-4xl font-serif font-extrabold text-gold mb-10 border-b border-gold/50 inline-block pb-2">
        <User className="inline-block w-8 h-8 mr-3"/>
        About Me
      </h3>
      <div className="flex  gap-12 text-gray-300 text-lg">
        <p>
         I am a passionate MERN Stack Developer focused on building clean, responsive, and user-friendly web applications. As a fresher, I specialize in React, Node.js, Express, and MongoDB, with hands-on experience creating real-world projects from scratch
        </p>
      </div>
    </div>
  </section>
);

const ProjectCard = ({ title, description, image ,demo}) => (
  <div className="bg-dark-navy rounded-xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-gold/30 border border-gray-700 hover:border-gold/50">
    <img src={image} alt={title} className="w-full h-48 object-cover object-center" />
    <div className="p-6">
      <h4 className="text-2xl font-serif text-light-gold mb-3">{title}</h4>
      <p className="text-gray-400 mb-6 text-sm">{description}</p>
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm font-medium text-gold hover:text-light-gold transition-colors group"
        >
        Live Demo
          <ChevronRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
    </a>
    </div>
  </div>
);

const ProjectsSection = () => (
  <section id="projects" className="py-20 bg-charcoal">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h3 className="text-4xl font-serif font-extrabold text-gold mb-12 border-b border-gold/50 inline-block pb-2">
        <Briefcase className="inline-block w-8 h-8 mr-3"/>
        Featured Projects
      </h3>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  </section>
);

const SkillsSection = () => (
  <section id="skills" className="py-20 bg-dark-navy">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h3 className="text-4xl font-serif font-extrabold text-gold mb-12 border-b border-gold/50 inline-block pb-2">
        <Zap className="inline-block w-8 h-8 mr-3"/>
        Expertise
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'Mango DB', 'MySQ/MY SQL', 'Express.JS', 'node.js', 'Java', 'C', 'Git'].map((skill) => (
          <div key={skill} className="p-4 bg-charcoal rounded-lg text-center shadow-lg border border-gray-700 transition-transform hover:scale-105 hover:border-gold">
            <p className="text-lg font-medium text-gray-200">{skill}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="py-20 bg-charcoal">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <h3 className="text-4xl font-serif font-extrabold text-gold mb-12 border-b border-gold/50 inline-block pb-2">
        <Mail className="inline-block w-8 h-8 mr-3" />
        Connect With Me
      </h3>

      <div className="max-w-xl mx-auto bg-dark-navy p-8 rounded-xl shadow-2xl border border-gray-700 text-center space-y-8">

        <p className="text-gray-300 text-lg">
          Feel free to reach out to collaborate or discuss new opportunities.
        </p>

        <div className="space-y-4">

          {/* LinkedIn */}
          <a
            href=" https://www.linkedin.com/in/iswarya-s-065708399/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full px-4 py-3 bg-charcoal border border-gray-600 rounded-lg text-gold hover:border-gold hover:text-light-gold transition-all"
          >
            🔗 LinkedIn Profile
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/ishuiswarya"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full px-4 py-3 bg-charcoal border border-gray-600 rounded-lg text-gold hover:border-gold hover:text-light-gold transition-all"
          >
            🐙 GitHub Profile
          </a>

          {/* Email */}
          <a
            href="mailto:iswaryadoss1@gmail.com "
            className="block w-full px-4 py-3 bg-charcoal border border-gray-600 rounded-lg text-gold hover:border-gold hover:text-light-gold transition-all"
          >
            ✉️ Email Me
          </a>

        </div>
      </div>
      
    </div>
  </section>
);


const Footer = () => (
    <footer className="bg-dark-navy py-10 border-t border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
            <p className="text-sm">
                &copy; {new Date().getFullYear()} Iswarya S. All Rights Reserved.
            </p>
            <p className="mt-2 text-xs">
                Designed with React & Tailwind CSS.
            </p>
        </div>
    </footer>
);


export default function App() {
  return (
    <div className="min-h-screen bg-dark-navy font-['Inter','sans-serif']">
      <style>
        {`
          /* Custom utility classes to support the dark theme colors */
          .bg-dark-navy { background-color: #10141D; }
          .bg-charcoal { background-color: #1A202C; }
          .text-gold { color: #D4AF37; }
          .bg-gold { background-color: #D4AF37; }
          .hover\:bg-light-gold:hover { background-color: #F0E68C; }
          .text-light-gold { color: #F0E68C; }
          .border-gold { border-color: #D4AF37; }
          .border-gold\/50 { border-color: rgba(212, 175, 55, 0.5); }
          .shadow-gold\/30 { box-shadow: 0 10px 15px -3px rgba(212, 175, 55, 0.3), 0 4px 6px -2px rgba(212, 175, 55, 0.25); }
        `}
      </style>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}