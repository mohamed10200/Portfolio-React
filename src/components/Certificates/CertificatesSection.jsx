'use client';




import introCyberImg from './All-certificates/Introduction-to-cybersecurty.png'
import packetTracerImg from './All-certificates/packet.png'
import iotDigitalImg from './All-certificates/Introduction-to-IOT.png'
import ibmImg from './All-certificates/IBM.png'
import Ai from './All-certificates/Build-with-AI-Masr.png'
import html from './All-certificates/HTML_certificate.jpg'
import css from './All-certificates/CSS_certificate.jpg'
import freelancer from './All-certificates/Freelancer.jpg'
import protectSystems from './All-certificates/Protect-systems.png'
import system from './All-certificates/System.png'
import digitalSafety from './All-certificates/Digital-safety.png'
import linkedin from './All-certificates/Linkedin.png'
import linux from './All-certificates/Linux.jpg'







import { Card, CardContent } from './ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';

const CERTIFICATES_DATA = [
  {
    id: 'intro-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    imageSrc: introCyberImg,
  },
  {
    id: 'packet-tracer',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    imageSrc: packetTracerImg,
  },
  {
    id: 'iot-digital-transformation',
    title: 'Introduction to IoT & Digital Transformation',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    imageSrc: iotDigitalImg,
  },
  {
    id: 'web-dev-fundamentals',
    title: 'Web Development Fundamentals',
    issuer: 'IBM SkillsBuild',
    year: '2026',
    imageSrc: ibmImg,
  },
  {
    id: 'ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'Google For Developers & ITI',
    year: '2025',
    imageSrc: Ai,
  },
  {
    id: 'html-fundamentals',
    title: 'HTML Fundamentals',
    issuer: 'Sololern',
    year: '2022',
    imageSrc: html,
  },
  {
    id: 'css-fundamentals',
    title: 'CSS Fundamentals',
    issuer: 'Sololern',
    year: '2022',
    imageSrc: css,
  },
  {
    id: 'freelancer',
    title: 'Freelancer',
    issuer: 'itida+gigs & eyouth',
    year: '2026',
    imageSrc: freelancer,
  },
  {
    id: 'protect-systems',
    title: 'Protecting Systems',
    issuer: 'EDRAAK',
    year: '2024',
    imageSrc: protectSystems,
  },
  {
    id: 'system-security',
    title: 'System Security',
    issuer: 'Microsoft Egypt & Minister of youth and sports',
    year: '2025',
    imageSrc: system,
  },
  {
    id: 'digital-safety',
    title: 'Digital Safety',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    imageSrc: digitalSafety,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn Learning',
    issuer: 'LinkedIn Learning',
    year: '2025',
    imageSrc: linkedin,
  },
  {
    id: 'linux',
    title: 'Linux Essentials',
    issuer: 'Programming Hub',
    year: '2024',
    imageSrc: linux,
  }
];

export function CertificatesCarousel() {
  return (
    <section
      id="certificates"
      className="mx-auto w-full max-w-6xl px-10 py-20 sm:px-14"
    >
      <div className="mb-10 text-center">
        <span className="text-xs font-bold tracking-[0.16em] text-purple-400 uppercase">
          CREDENTIALS & COURSES
        </span>
        <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          My Certificates
        </h2>
        <div className="mx-auto mt-3 h-[3px] w-11 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400" />
      </div>

      {/* نفس هيكل shadcn بالظبط مع تعديل العرض والمقاس */}
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {CERTIFICATES_DATA.map((cert) => (
            <CarouselItem
              key={cert.id}
              className="basis-full md:basis-1/2 lg:basis-1/3"
            >
              <div className="p-1.5">
                <Card className="overflow-hidden rounded-2xl border-purple-500/25 bg-[#100b1d] text-white transition-colors hover:border-purple-400/60">
                  <CardContent className="flex flex-col p-0">
                    {/* مقاس الشهادة الأفقي بدل aspect-square */}
                    <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                      <img
                        src={cert.imageSrc}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-contain p-1.5"
                      />
                    </div>

                    {/* اسم الشهادة والجهة المانحة */}
                    <div className="flex flex-col gap-1.5 border-t border-purple-500/15 bg-[#0c0816] p-4">
                      <h3 className="line-clamp-1 text-sm font-bold text-white sm:text-base">
                        {cert.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-purple-200/75">
                        <span className="truncate">{cert.issuer}</span>
                        <span className="rounded border border-purple-400/25 bg-purple-500/15 px-2 py-0.5 text-[11px] font-semibold text-purple-200">
                          {cert.year}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="border-purple-400/30 bg-[#140e24] text-purple-100 hover:bg-purple-600/30 hover:text-white" />
        <CarouselNext className="border-purple-400/30 bg-[#140e24] text-purple-100 hover:bg-purple-600/30 hover:text-white" />
      </Carousel>
    </section>
  );
}

export default CertificatesCarousel;
