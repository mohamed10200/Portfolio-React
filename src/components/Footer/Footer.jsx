'use client';

import React from 'react';
import {
  FaGithub,
  FaLinkedinIn,
  FaGlobe,
  FaEnvelope,
} from 'react-icons/fa';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/mohamed10200',
    icon: FaGithub,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: FaLinkedinIn,
  },
  {
    id: 'portfolio',
    label: 'Legacy Portfolio',
    href: 'https://mohamed10200.github.io/Mohammed/',
    icon: FaGlobe,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: FaEnvelope,
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 border-t border-purple-500/20 bg-[#090512]/90 backdrop-blur-md">
      {/* خط إضاءة بنفسجي علوي خفيف */}
      <div
        aria-hidden="true"
        className="mx-auto h-[1px] w-full max-w-4xl bg-gradient-to-r from-transparent via-purple-500/70 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-8 px-4 py-10 sm:px-6 md:flex-row">
        {/* الهوية / الاسم */}
        <div className="text-center md:text-left">
          <p className="text-lg font-extrabold tracking-tight text-white">
            Mohammed Khaled
          </p>
          <p className="mt-1 text-xs text-purple-200/65">
            Front-End Developer & UI/UX Designer
          </p>
        </div>

        {/* روابط التنقل السريعة */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-purple-100/75 sm:text-sm">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-purple-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* أيقونات السوشيال ميديا */}
        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((social) => {
            const IconComponent = social.icon;

            return (
              <a
                key={social.id}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                title={social.label}
                className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-purple-400/25 bg-[#120b22] text-purple-100 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/70 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]"
              >
                <IconComponent className="relative z-10 text-base transition-transform duration-300 group-hover:scale-110" />
              </a>
            );
          })}
        </div>
      </div>

      {/* السطر السفلي */}
      <div className="border-t border-purple-500/10 bg-[#06030c] px-4 py-4 text-center text-xs text-purple-200/55">
        © {new Date().getFullYear()} Mohammed Khaled. All rights reserved.
      </div>
    </footer>
  );
}