import { FaCode, FaFigma, FaDatabase, FaMicrosoft } from 'react-icons/fa';
import ServiceFlipCard from './ServiceFlipCard';

const SERVICES_DATA = [
  {
    badge: 'Web',
    title: 'Build Websites',
    backCaption: 'Modern & Responsive Web Apps',
    description: 'Build Responsive Websites For Stores, Personalities And Companies.',
    meta: 'React • Next.js • Responsive',
    icon: <FaCode />,
    accentColor: '#a855f7'
  },
  {
    badge: 'Design',
    title: 'Figma Designer',
    backCaption: 'Clean UI/UX & Interactive Prototypes',
    description: 'I Design Responsive And Modern User Interfaces For Websites And Applications.',
    meta: 'UI/UX • Wireframes • Prototypes',
    icon: <FaFigma />,
    accentColor: '#c084fc'
  },
  {
    badge: 'Database',
    title: 'Database Designer',
    backCaption: 'Structured Schemas & SQL Queries',
    description: 'Design Relational Databases, Tables, Keys, And Queries Using SQL Server.',
    meta: 'SQL Server • Schema • Queries',
    icon: <FaDatabase />,
    accentColor: '#9333ea'
  },
  {
    badge: 'ICDL & Office',
    title: 'Word & Office Suite',
    backCaption: 'Organized Docs & Office Workflows',
    description: 'Create Formatted Documents In Word, Organize Data Sheets, And Prepare Clean Office Files.',
    meta: 'ICDL • MS Word • Office Tools',
    icon: <FaMicrosoft />,
    accentColor: '#8b5cf6'
  }
];

const Services = () => {
  return (
    <section id="services" style={{ padding: '72px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#fff', marginBottom: '40px', fontSize: '2rem' }}>
        Services
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '28px',
          justifyItems: 'center'
        }}
      >
        {SERVICES_DATA.map(service => (
          <ServiceFlipCard
            key={service.title}
            badge={service.badge}
            title={service.title}
            backCaption={service.backCaption}
            description={service.description}
            meta={service.meta}
            icon={service.icon}
            accentColor={service.accentColor}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;