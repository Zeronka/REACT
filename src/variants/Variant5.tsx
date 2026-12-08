import { useEffect, useState } from 'react';

interface Currency {
  id: number;
  code: string;
  name: string;
  rate: number;
  change: number;
}

export default function Variant5() {
  const [data, setData] = useState<Currency[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('http://172.16.0.92:8080/api/variants/5', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Ошибка сервера');
        }

        const result: Currency[] = await response.json();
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
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Код</th>
            <th>Название</th>
            <th>Курс, ₽</th>
            <th>Изменение</th>
          </tr>
        </thead>
        <tbody>
          {data.map((currency) => {
            let changeClass = '';
            let arrow = '—';

            if (currency.change > 0) {
              changeClass = 'up';
              arrow = '↑';
            } else if (currency.change < 0) {
              changeClass = 'down';
              arrow = '↓';
            }

            return (
              <tr key={currency.id}>
                <td>{currency.code}</td>
                <td>{currency.name}</td>
                <td>{currency.rate.toFixed(2)}</td>
                <td className={changeClass}>
                  {arrow} {Math.abs(currency.change).toFixed(2)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
