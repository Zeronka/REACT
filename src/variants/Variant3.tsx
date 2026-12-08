import { useEffect, useState } from 'react';

interface Lesson {
  id: number;
  day: string;
  time: string;
  subject: string;
  teacher: string;
  room: string;
  online: boolean;
}

export default function Variant3() {
  const [data, setData] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('http://172.16.0.92:8080/api/variants/3', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Ошибка сервера');
        }

        const result: Lesson[] = await response.json();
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

  const onlineCount = data.filter((lesson) => lesson.online).length;

  return (
    <>
      <p>Онлайн-занятий: {onlineCount}</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>День</th>
              <th>Время</th>
              <th>Предмет</th>
              <th>Преподаватель</th>
              <th>Аудитория</th>
              <th>Формат</th>
            </tr>
          </thead>
          <tbody>
            {data.map((lesson) => (
              <tr key={lesson.id}>
                <td>{lesson.day}</td>
                <td>{lesson.time}</td>
                <td>{lesson.subject}</td>
                <td>{lesson.teacher}</td>
                <td>{lesson.room}</td>
                <td>{lesson.online ? <span className="badge">Онлайн</span> : 'Очно'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
