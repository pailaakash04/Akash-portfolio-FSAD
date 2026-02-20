import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04] py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="text-center md:text-left">
          <span className="gradient-text font-mono font-bold text-lg">AKASH</span>
          <p className="text-xs text-muted mt-1">
            Building digital experiences
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          {[
            { icon: FiGithub, href: 'https://github.com/Paila009', label: 'GitHub' },
            { icon: FiLinkedin, href: 'https://www.linkedin.com/in/paila-akash-560a39391/', label: 'LinkedIn' },
            { icon: FiMail, href: 'mailto:pailaakash041@gmail.com', label: 'Email' },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass text-muted hover:text-accent hover:bg-white/[0.04] transition-all duration-300"
              aria-label={social.label}
            >
              <social.icon size={18} />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted flex items-center gap-1">
          Made with <FiHeart size={12} className="text-accent" /> by Paila Akash
          <span className="ml-1">© {new Date().getFullYear()}</span>
        </p>
      </div>
    </footer>
  );
}
