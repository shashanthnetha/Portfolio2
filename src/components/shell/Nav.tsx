import React from 'react';
import { useUIStore } from '../../store/ui';

interface NavProps {
  onNavigate: (target: string) => void;
}

export const Nav: React.FC<NavProps> = ({ onNavigate }) => {
  const activeSection = useUIStore((state) => state.activeSection);

  const navItems = [
    { id: 'intro', label: 'Intro' },
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
  ];

  return (
    <header className="site-header" aria-label="Primary navigation">
      <a
        className="site-logo"
        href="#cinema"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('intro');
        }}
      >
        Shashanth Netha
      </a>

      <nav className="site-nav" aria-label="Main menu">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? 'is-current' : ''}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.id);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a
        className="language-switcher"
        href="https://www.linkedin.com/in/shashanth-pittala/"
        target="_blank"
        rel="noreferrer"
        aria-label="Open LinkedIn profile"
      >
        <span>in</span>
        <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
};
