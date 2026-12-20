import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const steamUrl = 'https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/';

function ParachuteMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 14.5C5.8 8.8 10.5 5 16 5s10.2 3.8 11 9.5H5Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 14.5 11 25m15.5-10.5L21 25M16 14.5V25m-4.5 0h9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 14.5c1.7-2 4.1-3.2 7-3.2s5.3 1.2 7 3.2" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const links = [
    { href: '#match', label: 'Матч' },
    { href: '#maps', label: 'Карты' },
    { href: '#backpack', label: 'Рюкзак' },
  ];

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={closeMenu} aria-label="PUBG: BATTLEGROUNDS, наверх">
          <span className="brand-mark"><ParachuteMark /></span>
          <span>PUBG: BATTLEGROUNDS</span>
        </a>
        <nav className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="steam-button" href={steamUrl} target="_blank" rel="noreferrer">
            Играть бесплатно <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
