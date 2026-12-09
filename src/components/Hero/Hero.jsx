import './Hero.css';
import { FaFacebookF, FaBloggerB, FaGithub, FaLinkedinIn } from 'react-icons/fa';

import GhostFibers from '../Background/GhostFibers'
import RotatingText from './RotatingText';
import CurvedLoop from './CurvedLoop';


import htmlImg from './tech/html.png';
import cssImg from './tech/css.png';
import jsImg from './tech/js.png';
import tsImg from './tech/ts.jpg';
import reactImg from './tech/react.png';
import nodeImg from './tech/nodejs.png';
import gitImg from './tech/git.png';

const HERO_TECH_LOGOS = [
  { name: 'HTML5', src: htmlImg },
  { name: 'CSS3', src: cssImg },
  { name: 'JavaScript', src: jsImg },
  { name: 'TypeScript', src: tsImg },
  { name: 'React', src: reactImg },
  { name: 'Node.js', src: nodeImg },
  { name: 'Git', src: gitImg }
];








const ROLES = [
  'a Front-End Developer (React)',
  'a UI/UX Designer',
  'a Database Designer',
  'a Next.js & UI Builder'
];

const Hero = () => {
  return (
    <section className="hero" id="home">
      {/* طبقة الخلفية التفاعلية (Ghost Fibers) */}
      
        <div className="hero__bg" aria-hidden="true">
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
  <GhostFibers
    glowColor="#8b5cf6"
    layers={3}
    twist={1.2}
    threads={72}
    fiberStyle="dots"
    depthOfField={0.85}
    hoverEffect="focus"
    intro
    mouseInteraction
    lineColor="#dfd1fc"
    secondaryColor="#6f4ac5"
    gradient="depth"
    waves={1}
    volume={0.7}
    spread={1}
    scale={1}
    rotation={18}
    perspective={0.65}
    density={1}
    thickness={1}
    tips={0}
    foldGlow={1}
    speed={0.5}
    flow={0.4}
    rollSpeed={0.15}
    focusDepth={0}
    particles={0.5}
    sparkle={0.5}
    glow={0.8}
    brightness={1}
    vignette={0.3}
    grain={0.06}
    mouseStrength={1}
    pulseOnClick
    lightMode={false}
/>
</div>

      </div>

      

      {/* محتوى الهيرو */}
      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__greeting">Hello, I'm</p>

          <h1 className="hero__name">Mohammed Khaled</h1>

          <div className="hero__role">
            <span className="hero__role-static">And I'm</span>
            <RotatingText
              texts={ROLES}
              mainClassName="hero__role-rotating"
              splitLevelClassName="hero__role-word"
              elementLevelClassName="hero__role-char"
              highlight={true}
              highlightColor="#9333ea"
              effect="blur"
              direction="up"
              staggerDuration={0.025}
              staggerFrom="first"
              rotationInterval={2400}
              loop={true}
              auto={true}
            />
          </div>

          <div className="hero__actions">
            <a href="#projects" className="hero__cta">
              View My Work
            </a>
          </div>

          <div className="hero__socials" aria-label="Social Media Links">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://blogger.com"
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="Blogger"
            >
              <FaBloggerB />
            </a>
            <a
              href="https://github.com/mohamed10200"
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        

        {/* مساحة اليمين: بتبرز حركة خيوط Ghost Fibers */}
        <div className="hero__visual" aria-hidden="true" />

        <div className="hero-tech-stack">
  <span className="hero-tech-label">TECHNOLOGIES I WORK WITH</span>
  <div className="hero-tech-grid">
    {HERO_TECH_LOGOS.map(tech => (
      <div
        key={tech.name}
        className="hero-tech-item"
        title={tech.name}
      >
        <img
          src={tech.src}
          alt={tech.name}
          className="hero-tech-img"
          draggable={false}
        />
      </div>
    ))}
  </div>
</div>

      </div>



    




      
    <div className="curved-loop-container">

    <CurvedLoop
          marqueeText="Web Developer ✦ REACT ✦ UI/UX ✦ DATABASE DESIGN ✦HTML ✦CSS ✦ JavaScript ✦React ✦KaliLinux ✦GitHub ✦Figma"
          shape="arc"
          speed={1.1}
          curveAmount={180}
          direction="left"
          color="rgb(208, 197, 225)"
          fontSize={64}
          fontWeight={800}
          letterSpacing={-1.5}
          separator="✦"
          separatorColor="#562386"
          outline={false}
          scrollBoost={2}
          edgeFade={0.25}
          interactive
          pauseOnHover={false}
        />

    </div>
    


    </section>


  );
};

export default Hero;