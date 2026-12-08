import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Variant1 from './variants/Variant1';
import Variant2 from './variants/Variant2';
import Variant3 from './variants/Variant3';
import Variant4 from './variants/Variant4';
import Variant5 from './variants/Variant5';
import Variant6 from './variants/Variant6';
import Variant7 from './variants/Variant7';
import Variant8 from './variants/Variant8';


const variants = [
  { title: 'Команда проекта', component: Variant1 },
  { title: 'Каталог книг', component: Variant2 },
  { title: 'Расписание занятий', component: Variant3 },
  { title: 'Меню кофейни', component: Variant4 },
  { title: 'Курсы валют', component: Variant5 },
  { title: 'Список задач', component: Variant6 },
  { title: 'Погода в городах', component: Variant7 },
  { title: 'Фильмы', component: Variant8 },
];

function App() {
  const [selected, setSelected] = useState(0);
  const CurrentVariant = variants[selected].component;

  return (
    <main>
      <h1>Варианты заданий</h1>

      <nav aria-label="Выбор варианта">
        {variants.map((variant, index) => (
          <button
            key={variant.title}
            className={selected === index ? 'active' : ''}
            onClick={() => setSelected(index)}
          >
            {index + 1}. {variant.title}
          </button>
        ))}
      </nav>

      <section>
        <h2>{variants[selected].title}</h2>
        <CurrentVariant />
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
