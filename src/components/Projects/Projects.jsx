'use client';

import { useState } from 'react';
import TiltedCard, { TiltedCardLayer } from './TiltedCard';


const PROJECTS_DATA = [
  {
    id: 'horus-hotels',
    number: '01',
    badge: 'Full-Stack & DB',
    title: 'Horus Hotels',
    shortDesc: 'Hotel management platform with rooms, bookings, guests, and payments.',
    description:
      'Full-stack hotel management application built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, Node.js/Express API, Supabase admin auth, and SQL Server (HotelDB) for rooms, bookings, guests, nationalities, and payments.',
    linkLabel: 'View Project',
    href: '#project-horus-hotels',
    imageSrc: 'Projects-Img/Horus-Hotels.png',
    altText: 'Horus Hotels management system preview',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'SQL Server', 'Supabase']
  },
  {
    id: 'accounting-software',
    number: '02',
    badge: 'Accounting System',
    title: 'Accounting Software',
    shortDesc: 'Smart accounting program with chart of accounts & journal.',
    description: 'A Smart Accounting Program That Includes A Chart Of Accounts, Ledgers, And An American Journal.',
    linkLabel: 'View Project',
    href: 'https://docs.google.com/spreadsheets/d/1Hq94UHLoxa9v-qpOmloKXPwV9xN-GI_3/edit?usp=sharing&amp;ouid=111685459218519333454&amp;rtpof=true&amp;sd=true',
    imageSrc: 'Projects-Img/Excel-Traning.png',
    altText: 'Accounting Software preview',
    tech: ['Excel', 'XLOOKUP', 'PivotTables']
  },
  {
    id: 'legacy-portfolio',
    number: '03',
    badge: 'Portfolio Archive',
    title: 'Previous Personal Portfolio',
    shortDesc: 'Earlier version of my personal portfolio showcasing web projects and skills.',
    description:'Previous edition of my personal portfolio built with HTML, CSS, and JavaScript, featuring services, projects, contact, certifications, and core web technologies.',
    linkLabel: 'View Project',
    href: 'https://mohamed10200.github.io/Mohammed/',
    imageSrc: 'Projects-Img/Portfolio.png',
    altText: 'Previous personal portfolio website preview',
    tech: ['HTML', 'CSS', 'JavaScript', 'UI Showcase']
  },
  {
    id: 'food-3d-app',
    number: '04',
    badge: '3D & Interactive UI',
    title: '3D Food Showcase App',
    shortDesc: 'Interactive 3D food menu display in a smooth, simple way.',
    description: 'The Latest Design Of A Program To Display 3D Food In Smooth And Simple Way with interactive previews.',
    linkLabel: 'View Project',
    href: 'https://www.figma.com/proto/wMWB6iWGUa6wWgnM77E4sh?node-id=0-1&amp;t=T16ujtkqY92HlJAS-6',
    imageSrc: 'Projects-Img/Figma-Malfoof.png',
    altText: '3D Food App preview',
    tech: ['UI/UX', '3D Visuals', 'Prototyping']
  },
  {
    id: 'medical-app',
    number: '05',
    badge: 'Mobile UI / UX',
    title: 'Latest Designer App',
    shortDesc: 'Modern medical application interface with smooth user flow.',
    description: 'The Latest Design To Face A Medical Application with clean components, appointment booking, and patient dashboard.',
    linkLabel: 'View Project',
    href: 'https://www.figma.com/proto/KnFbgqQjpTucWFzEW0P1An?node-id=0-1&amp;t=T16ujtkqY92HlJAS-6',
    imageSrc: 'Projects-Img/Figma-El-Rehab.png',
    altText: 'Latest Designer App preview',
    tech: ['Figma', 'UI/UX', 'Mobile']
  },
  
  {
    id: 'data-presentation',
    number: '06',
    badge: 'Data & Big Data',
    title: 'Data Presentation',
    shortDesc: 'Visual presentation comparing Data and Big Data concepts.',
    description: 'A Presentation About Data, Big Data, And The Difference Between Them with clear architecture diagrams.',
    linkLabel: 'View Project',
    href: 'https://docs.google.com/presentation/d/1_pUHIhSlwFd6V3r68DoSKUXL17IfKITd/edit?usp=sharing&amp;ouid=111685459218519333454&amp;rtpof=true&amp;sd=true',
    imageSrc: 'Projects-Img/PowerPoint.png',
    altText: 'Data Presentation preview',
    tech: ['Big Data', 'Analytics', 'Presentation']
  },
];

const ProjectCardItem = ({ project, introDelay }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="project-card-slot"
      onPointerEnter={() => setFlipped(true)}
      onPointerLeave={() => setFlipped(false)}
    >
      <TiltedCard
        altText={project.altText}
        captionText={project.title}
        showTooltip={false}
        containerWidth="100%"
        containerHeight="340px"
        imageWidth="100%"
        imageHeight="340px"
        rotateAmplitude={10}
        scaleOnHover={1.03}
        glare={0.4}
        glareColor="#a855f7"
        shadow={0.55}
        radius={16}
        introDelay={introDelay}
        flipped={flipped}
        onFlip={next => setFlipped(next)}
        backContent={
          <div className="project-back-card">
            <div className="project-back-header">
              <span className="project-back-badge">{project.badge}</span>
              <span className="project-back-num">{project.number}</span>
            </div>

            <div className="project-back-body">
              <div className="project-back-title-wrap">
                <span className="project-back-bar" aria-hidden="true" />
                <h3 className="project-back-title">{project.title}</h3>
              </div>
              <p className="project-back-desc">{project.description}</p>

              <div className="project-back-tags">
                {project.tech.map(item => (
                  <span key={item} className="project-back-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-back-link"
              onClick={e => e.stopPropagation()}
            >
              {project.linkLabel} <span aria-hidden="true">↗</span>
            </a>
          </div>
        }
      >
        {/* الواجهة الأمامية المطابقة للصورة */}
        <div className="project-front-layout">
          <div className="project-front-media">
            <img
              src={project.imageSrc}
              alt={project.altText}
              className="project-front-img"
              draggable={false}
            />
            <TiltedCardLayer depth={20}>
              <span className="project-front-number">{project.number}</span>
            </TiltedCardLayer>
          </div>

          <div className="project-front-info">
            <h3 className="project-front-title">{project.title}</h3>
            <p className="project-front-desc">{project.shortDesc}</p>
            <div className="project-front-footer">
              <span className="project-front-cta">
                {project.linkLabel} <span aria-hidden="true">↗</span>
              </span>
            </div>
          </div>
        </div>
      </TiltedCard>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <span className="projects-eyebrow">FEATURED PROJECTS</span>
        <h2 className="projects-heading">Some of My Recent Work</h2>
        <span className="projects-underline" aria-hidden="true" />
      </div>

      <div className="projects-grid">
        {PROJECTS_DATA.map((project, index) => (
          <ProjectCardItem
            key={project.id}
            project={project}
            introDelay={index * 90}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;