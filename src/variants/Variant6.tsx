import { useEffect, useState } from 'react';

interface Task {
  id: number;
  title: string;
  priority: string;
  done: boolean;
  deadline: string;
  assignee: string;
}

export default function Variant6() {
  const [data, setData] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('http://172.16.0.92:8080/api/variants/6', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Ошибка сервера');
        }

        const result: Task[] = await response.json();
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

  const remainingCount = data.filter((task) => !task.done).length;

  return (
    <>
      <p>Осталось задач: {remainingCount}</p>
      <ul className="tasks">
        {data.map((task) => {
          let priorityClass = 'green';

          if (task.priority === 'Высокий') {
            priorityClass = 'high';
          } else if (task.priority === 'Средний') {
            priorityClass = 'medium';
          }

          return (
            <li key={task.id}>
              <span className={task.done ? 'done' : ''}>
                {task.title} — {task.assignee}, срок: {task.deadline}
              </span>{' '}
              <span className={`badge ${priorityClass}`}>{task.priority}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
