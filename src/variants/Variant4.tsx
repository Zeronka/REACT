import { useEffect, useState } from 'react';

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  calories: number;
  vegan: boolean;
}

export default function Variant4() {
  const [data, setData] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('http://172.16.0.92:8080/api/variants/4', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Ошибка сервера');
        }

        const result: MenuItem[] = await response.json();
        setData(result);
      } catch {
        if (!controller.signal.aborted) {
          setError('Не удалось загрузить данные. Проверьте подключение к серверу.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => controller.abort();
  }, []);

  if (loading) {
    return <p>Загрузка...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  const veganCount = data.filter((item) => item.vegan).length;

  return (
    <>
      <p>Веганских позиций: {veganCount}</p>
      <div className="cards">
        {data.map((item) => (
          <article key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.category}</p>
            <p>{item.price} ₽</p>
            <p>{item.calories} ккал</p>
            {item.vegan && <span className="badge green">Vegan</span>}
          </article>
        ))}
      </div>
    </>
  );
}
