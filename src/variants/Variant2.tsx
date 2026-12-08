import { useEffect, useState } from 'react';

interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: string;
  pages: number;
  available: boolean;
}

export default function Variant2() {
  const [data, setData] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('http://172.16.0.92:8080/api/variants/2', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Ошибка сервера');
        }

        const result: Book[] = await response.json();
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

  const availableCount = data.filter((book) => book.available).length;

  return (
    <>
      <p>Доступно книг: {availableCount}</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Автор</th>
              <th>Год</th>
              <th>Жанр</th>
              <th>Страниц</th>
              <th>Наличие</th>
            </tr>
          </thead>
          <tbody>
            {data.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.year}</td>
                <td>{book.genre}</td>
                <td>{book.pages}</td>
                <td>
                  <span className={`badge ${book.available ? 'green' : 'gray'}`}>
                    {book.available ? 'Доступна' : 'Недоступна'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
