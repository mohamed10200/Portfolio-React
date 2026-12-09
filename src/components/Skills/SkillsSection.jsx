'use client';

import React from 'react';

// استورد صور اللغات والتقنيات من فولدرك داخل src (عدّل المسار والامتداد حسب ملفاتك)
import htmlImg from '../Hero/tech/html.png';
import cssImg from '../Hero/tech/css.png';
import jsImg from '../Hero/tech/js.png';
import tsImg from '../Hero/tech/ts.jpg';
import reactImg from '../Hero/tech/react.png';

import nodeImg from '../Hero/tech/nodejs.png';
import sqlServerImg from '../Hero/tech/sql.png';
import gitImg from '../Hero/tech/git.png';

import figmaImg from '../Hero/tech/Figma.png';

const SKILLS_DATA = [
  { id: 'html', name: 'HTML5', imageSrc: htmlImg, accent: '#f97316' },
  { id: 'css', name: 'CSS3', imageSrc: cssImg, accent: '#38bdf8' },
  { id: 'js', name: 'JavaScript', imageSrc: jsImg, accent: '#facc15' },
  { id: 'ts', name: 'TypeScript', imageSrc: tsImg, accent: '#60a5fa' },
  { id: 'react', name: 'React', imageSrc: reactImg, accent: '#22d3ee' },
  { id: 'node', name: 'Node.js', imageSrc: nodeImg, accent: '#4ade80' },
  { id: 'git', name: 'Git', imageSrc: gitImg, accent: '#fb7185' },
  { id: 'sqlserver', name: 'SQL Server', imageSrc: sqlServerImg, accent: '#c084fc' },
  { id: 'figma', name: 'Figma', imageSrc: figmaImg, accent: '#e879f9' },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      {/* عنوان السكشن */}
      <div className="mb-8 text-center sm:mb-12">
        <span className="text-xs font-bold tracking-[0.18em] text-purple-400 uppercase">
          TECH STACK
        </span>
        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
          Skills
        </h2>
        <div className="mx-auto mt-3 h-[3px] w-12 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-500" />
      </div>

      {/* شبكة الكروت */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
        {SKILLS_DATA.map((skill) => (
          <div
            key={skill.id}
            className="group relative overflow-hidden rounded-xl p-[1.5px] shadow-lg shadow-black/50 transition-transform duration-300 hover:-translate-y-1 sm:rounded-2xl"
          >
            {/* بوردر متحرك على الحافة */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[120%] block animate-[spin_6s_linear_infinite] opacity-55 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: `conic-gradient(from 0deg, transparent 0deg, transparent 235deg, ${skill.accent} 295deg, #a855f7 335deg, transparent 360deg)`,
              }}
            />

            {/* جسم الكارت الداخلي */}
            <div className="relative z-10 flex h-[104px] w-full flex-col items-center justify-center gap-2 rounded-[10.5px] border border-purple-500/15 bg-[#0e091a]/95 px-2.5 py-3 backdrop-blur-md transition-colors duration-300 group-hover:border-purple-400/35 group-hover:bg-[#140c26] sm:h-[132px] sm:gap-3 sm:rounded-[14.5px] sm:px-3 sm:py-4">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg border p-1.5 transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14 sm:rounded-xl sm:p-2"
                style={{
                  backgroundColor: `${skill.accent}14`,
                  borderColor: `${skill.accent}40`,
                }}
              >
                <img
                  src={skill.imageSrc}
                  alt={skill.name}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>

              <span className="text-[11px] font-bold tracking-wide text-purple-50 sm:text-sm">
                {skill.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}