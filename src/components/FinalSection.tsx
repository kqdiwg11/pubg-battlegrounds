import { ArrowUpRight } from 'lucide-react';

const steamUrl = 'https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/';
const pubgUrl = 'https://pubg.com/';

export default function FinalSection() {
  return (
    <section className="final" aria-label="Финальный призыв">
      <div className="container">
        <div className="final-inner">
          <p className="final-line">Winner Winner<br /><span>Chicken Dinner</span></p>
          <a className="steam-button" href={steamUrl} target="_blank" rel="noreferrer">Играть бесплатно <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <footer className="footer">
          <span>Неофициальный фан-проект · PUBG: BATTLEGROUNDS принадлежит KRAFTON</span>
          <a href={pubgUrl} target="_blank" rel="noreferrer">Официальный сайт PUBG <ArrowUpRight size={12} aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  );
}
