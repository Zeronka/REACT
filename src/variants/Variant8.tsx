import { useEffect, useState } from 'react';

interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string;
  rating: number;
  duration: number;
}

export default function Variant8() {
  const [data, setData] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('http://172.16.0.92:8080/api/variants/8', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Ошибка сервера');
        }

        const result: Movie[] = await response.json();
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

  return (
    <>
      <p>Всего фильмов: {data.length}</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Год</th>
              <th>Жанр</th>
              <th>Рейтинг</th>
              <th>Длительность</th>
            </tr>
          </thead>
          <tbody>
            {data.map((movie) => (
              <tr key={movie.id}>
                <td>{movie.title}</td>
                <td>{movie.year}</td>
                <td>{movie.genre}</td>
                <td>{movie.rating.toFixed(1)}</td>
                <td>{movie.duration} мин</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
