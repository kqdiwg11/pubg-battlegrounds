import { useState } from 'react';
import { Dices, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';

type MapData = {
  name: string;
  code: string;
  size: string;
  image: string;
  alt: string;
  terrain: string;
  landing: string;
  observation: string;
  coordinates: string;
};

const maps: MapData[] = [
  { name: 'Эрангель', code: 'Поле 01 / умеренный климат', size: '8×8 км', image: './images/erangel.jpg', alt: 'Зелёные холмы и пёстрые сельскохозяйственные поля с дорогами', terrain: 'Зелёные холмы, поля и длинные линии обзора.', landing: 'Pochinki', observation: 'Много домов и быстрый доступ к дорогам. После сбора лута держи в уме открытые поля на выезде.', coordinates: 'N 35° 07′ 12″ / E 126° 49′ 08″' },
  { name: 'Мирамар', code: 'Поле 02 / сухое плато', size: '8×8 км', image: './images/miramar.jpg', alt: 'Пыльное пустынное плато с низкими дюнами и далёкими горами', terrain: 'Пыльная пустыня, перепады высот и открытый горизонт.', landing: 'Pecado', observation: 'Арена даёт быстрый лут, но шум привлекает соседние команды. Заранее реши, через какой каньон уйдёшь.', coordinates: 'N 24° 18′ 44″ / W 102° 15′ 09″' },
  { name: 'Санок', code: 'Поле 03 / тропический пояс', size: '4×4 км', image: './images/sanhok.jpg', alt: 'Тропическая река среди густой зелени и пальм', terrain: 'Влажные джунгли, река и короткие дистанции.', landing: 'Bootcamp', observation: 'Центральная позиция даёт темп, но шум здесь слышен далеко. Используй зелень как укрытие до следующего круга.', coordinates: 'N 14° 01′ 30″ / E 99° 43′ 21″' },
];

export default function MapsSection() {
  const [active, setActive] = useState(0);
  const map = maps[active];

  const chooseRandom = () => {
    const next = (active + 1 + Math.floor(Math.random() * (maps.length - 1))) % maps.length;
    setActive(next);
  };

  return (
    <section id="maps" className="section" aria-labelledby="maps-title">
      <div className="container">
        <Reveal className="map-header">
          <div><div className="eyebrow">Точки высадки</div><h2 id="maps-title" className="section-title">Куда прыгаем?</h2></div>
          <button type="button" className="map-random" onClick={chooseRandom}><Dices aria-hidden="true" /> Случайная карта</button>
        </Reveal>
        <Reveal className="map-selector">
          <div className="map-tabs" role="tablist" aria-label="Выбор карты">
            {maps.map((item, index) => (
              <button key={item.name} className="map-tab" type="button" role="tab" aria-selected={active === index} aria-controls={`map-panel-${index}`} onClick={() => setActive(index)}>{item.name}</button>
            ))}
          </div>
          <div id={`map-panel-${active}`} className="map-panel" role="tabpanel" aria-live="polite">
            <div className="map-image-wrap">
              <img className="map-image" src={map.image} width="1600" height="1067" alt={map.alt} />
              <span className="map-coordinate">{map.coordinates}</span>
            </div>
            <div className="map-info">
              <div className="map-code">{map.code}</div>
              <h3>{map.name}</h3>
              <div className="map-size"><b>{map.size}</b> условный размер поля боя</div>
              <p>{map.terrain}</p>
              <div className="landing-note"><small>Названная точка</small><strong><MapPin size={18} aria-hidden="true" /> {map.landing}</strong><span>{map.observation}</span></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
