import { Reveal } from './Reveal';

const steps = [
  { number: '01', title: 'Выбери посадку', text: 'Оцени линию полёта и реши, где риск оправдан. Город даст добычу, окраина — время.' },
  { number: '02', title: 'Собери снаряжение', text: 'Найди оружие, защиту и расходники. Первый найденный ствол уже меняет правила встречи.' },
  { number: '03', title: 'Дойди до круга', text: 'Следи за безопасной зоной, слушай транспорт и оставляй себе путь для отступления.' },
];

export default function MatchSection() {
  return (
    <section id="match" className="section" aria-labelledby="match-title">
      <div className="container">
        <Reveal>
          <div className="eyebrow">Полевой порядок действий</div>
          <h2 id="match-title" className="section-title">От прыжка до последнего круга</h2>
          <p className="section-intro">Матч строится на простых решениях, принятых вовремя. Три шага — и каждый оставляет след на карте.</p>
        </Reveal>
        <div className="match-grid grid-12">
          <div className="match-path" aria-hidden="true" />
          {steps.map((step) => (
            <Reveal key={step.number} className="match-step">
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mode-note">
          <div><strong>Соло</strong><span>Решения только на твоей совести.</span></div>
          <div><strong>Дуо</strong><span>Два голоса, один маршрут и взаимное прикрытие.</span></div>
          <div><strong>Отряды</strong><span>Командная игра для тех, кто держит связь.</span></div>
        </Reveal>
      </div>
    </section>
  );
}
