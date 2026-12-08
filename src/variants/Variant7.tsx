import { useEffect, useState } from 'react';

interface Weather {
  id: number;
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  wind: number;
}

export default function Variant7() {
  const [data, setData] = useState<Weather[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('http://172.16.0.92:8080/api/variants/7', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Ошибка сервера');
        }

        const result: Weather[] = await response.json();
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

  const coldCities = data.filter((weather) => weather.temperature < 0).length;

  return (
    <>
      <p>Городов с температурой ниже нуля: {coldCities}</p>
      <div className="cards">
        {data.map((weather) => (
          <article key={weather.id}>
            <h3>{weather.city}</h3>
            <p className={weather.temperature < 0 ? 'cold' : ''}>
              {weather.temperature} °C
            </p>
            <p>{weather.condition}</p>
            <p>Влажность: {weather.humidity}%</p>
            <p>Ветер: {weather.wind} м/с</p>
          </article>
        ))}
      </div>
    </>
  );
}
