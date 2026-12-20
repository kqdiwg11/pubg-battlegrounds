import { useState, type SVGProps } from 'react';
import { RotateCcw, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

type IconProps = SVGProps<SVGSVGElement>;
type Item = { id: string; name: string; description: string; icon: (props: IconProps) => JSX.Element };

function BandageIcon(props: IconProps) { return <svg viewBox="0 0 32 32" fill="none" {...props}><path d="m7 20 13-13a4 4 0 0 1 5.7 5.7l-13 13A4 4 0 0 1 7 20Z" stroke="currentColor" strokeWidth="1.5"/><path d="m11 17 4 4m1-9 4 4m-8 1 2 2m3-5 2 2" stroke="currentColor" strokeWidth="1.5"/></svg>; }
function MedkitIcon(props: IconProps) { return <svg viewBox="0 0 32 32" fill="none" {...props}><rect x="5" y="9" width="22" height="17" stroke="currentColor" strokeWidth="1.5"/><path d="M11 9V6h10v3m-5 4v8m-4-4h8" stroke="currentColor" strokeWidth="1.5"/></svg>; }
function DrinkIcon(props: IconProps) { return <svg viewBox="0 0 32 32" fill="none" {...props}><path d="M9 8h14l-1.5 19h-11L9 8Zm2-3h10m-11 7h12" stroke="currentColor" strokeWidth="1.5"/><path d="M13 16h6m-4 4h2" stroke="currentColor" strokeWidth="1.5"/></svg>; }
function SmokeIcon(props: IconProps) { return <svg viewBox="0 0 32 32" fill="none" {...props}><path d="M9 21h13a3 3 0 0 0 0-6h-1a5 5 0 0 0-9-2 4 4 0 0 0-3 8Z" stroke="currentColor" strokeWidth="1.5"/><path d="M7 25h18" stroke="currentColor" strokeWidth="1.5"/></svg>; }
function ScopeIcon(props: IconProps) { return <svg viewBox="0 0 32 32" fill="none" {...props}><circle cx="15" cy="15" r="8" stroke="currentColor" strokeWidth="1.5"/><circle cx="15" cy="15" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="m21 21 6 6M15 4v5m0 12v5M4 15h5m12 0h5" stroke="currentColor" strokeWidth="1.5"/></svg>; }
function PanIcon(props: IconProps) { return <svg viewBox="0 0 32 32" fill="none" {...props}><ellipse cx="13" cy="18" rx="8" ry="6" stroke="currentColor" strokeWidth="1.5"/><path d="m19 16 8-6m-4 2 3 3" stroke="currentColor" strokeWidth="1.5"/></svg>; }

const items: Item[] = [
  { id: 'bandage', name: 'Бинты', description: 'Быстрое восстановление', icon: BandageIcon },
  { id: 'medkit', name: 'Аптечка', description: 'Полное лечение', icon: MedkitIcon },
  { id: 'drink', name: 'Энергетик', description: 'Буст для движения', icon: DrinkIcon },
  { id: 'smoke', name: 'Дымовая граната', description: 'Скрыть переход', icon: SmokeIcon },
  { id: 'scope', name: 'Прицел', description: 'Контроль дистанции', icon: ScopeIcon },
  { id: 'pan', name: 'Сковорода', description: 'Последняя линия', icon: PanIcon },
];

const feedback = [
  'Выбери приоритеты перед высадкой.',
  'База выживания собрана. Добавь ещё один приоритет.',
  'Хороший баланс: лечение и темп.',
  'Готово. Теперь решает маршрут.',
];

const steamUrl = 'https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/';

export default function BackpackSection() {
  const [selected, setSelected] = useState<string[]>([]);
  const [limitMessage, setLimitMessage] = useState('');

  const toggleItem = (id: string) => {
    if (selected.includes(id)) {
      setSelected((current) => current.filter((item) => item !== id));
      setLimitMessage('');
      return;
    }
    if (selected.length >= 3) {
      setLimitMessage('Три приоритета — предел этой фанатской раскладки. Сначала сбрось один.');
      return;
    }
    setSelected((current) => [...current, id]);
    setLimitMessage('');
  };

  const reset = () => {
    setSelected([]);
    setLimitMessage('');
  };

  return (
    <section id="backpack" className="section" aria-labelledby="backpack-title">
      <div className="container">
        <Reveal>
          <div className="eyebrow">Подготовка к матчу</div>
          <h2 id="backpack-title" className="section-title">Собери рюкзак</h2>
          <p className="section-intro">Расставь приоритеты до того, как коснёшься земли. Это фанатская разминка для головы, не ограничение настоящего инвентаря.</p>
        </Reveal>
        <div className="backpack-grid grid-12">
          <Reveal className="crate-scene" aria-label="Иллюстрация ящика снабжения с красным дымом">
            <span className="crate-caption">АЭРОСБРОС / ЯЩИК СНАБЖЕНИЯ / 04:17</span>
            <div className="smoke" aria-hidden="true" />
            <div className="crate" aria-hidden="true" />
            <div className="crate-footer"><span>НИЖЕ ПРОФИЛЬ</span><span>ЗОНА СБРОСА</span></div>
          </Reveal>
          <Reveal className="pack-list">
            <div className="pack-list-header"><div className="eyebrow">Выбор приоритетов</div><span className="pack-count" aria-live="polite">{selected.length} / 3</span></div>
            <div className="pack-items" role="group" aria-label="Приоритеты экипировки">
              {items.map((item) => { const Icon = item.icon; const active = selected.includes(item.id); return <button key={item.id} type="button" className="pack-item" aria-pressed={active} onClick={() => toggleItem(item.id)}><span className="item-icon"><Icon aria-hidden="true" /></span><span className="item-copy"><strong>{item.name}</strong><span>{item.description}</span></span></button>; })}
            </div>
            <div className="pack-feedback" aria-live="polite">{limitMessage || feedback[selected.length]}</div>
            <div className="pack-actions"><button type="button" className="reset-button" onClick={reset}><RotateCcw size={13} aria-hidden="true" /> Сбросить</button><a className="amber-button" href={steamUrl} target="_blank" rel="noreferrer">В Steam <ArrowUpRight size={14} aria-hidden="true" /></a></div>
            <p className="pack-disclaimer">Три слота здесь — только способ сделать выбор заметнее. В игре количество предметов зависит от места в рюкзаке.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
