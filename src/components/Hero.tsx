import { ArrowDown, ArrowRight } from 'lucide-react';

const steamUrl = 'https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <img className="hero-media" src="./images/hero-alt.jpg" width="4000" height="3000" alt="Парашютист покидает транспортный самолёт на фоне ясного неба" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="container hero-content">
        <div className="grid-12">
          <div style={{ gridColumn: '1 / span 8' }}>
            <div className="hero-kicker">Полевой брифинг / 01—00</div>
            <h1 id="hero-title"><span>PUBG</span><span>BATTLEGROUNDS</span></h1>
            <p className="hero-lead">До ста игроков. Один самолёт. Где ты прыгнешь?</p>
            <div className="hero-actions">
              <a className="amber-button" href="#maps">Выбрать точку высадки <ArrowRight size={15} aria-hidden="true" /></a>
              <a className="text-link" href={steamUrl} target="_blank" rel="noreferrer">Открыть в Steam</a>
            </div>
          </div>
        </div>
      </div>
      <div className="compass-strip" aria-label="Компас">
        <div className="container compass-inner">
          <span>35° 07′ 12″ N</span>
          <div className="compass-scale" aria-hidden="true"><span>N</span><span>NE</span><span className="compass-center">▼</span><span>SE</span><span>S</span></div>
          <span>126° 49′ 08″ E</span>
        </div>
      </div>
      <a className="hero-scroll" href="#match" aria-label="К секции о матче"><ArrowDown size={17} aria-hidden="true" /></a>
    </section>
  );
}
