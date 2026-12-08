import { useEffect, useState } from 'react';

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  salary: number;
  remote: boolean;
}

export default function Variant1() {
  const [data, setData] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const response = await fetch('http://172.16.0.92:8080/api/variants/1', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Ошибка сервера');
        }

        const result: Employee[] = await response.json();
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
      <p>Всего сотрудников: {data.length}</p>
      <div className="cards">
        {data.map((employee) => (
          <article key={employee.id}>
            <h3>{employee.name}</h3>
            <p>{employee.role}</p>
            <p>Отдел: {employee.department}</p>
            <p>Зарплата: {employee.salary.toLocaleString('ru-RU')} ₽</p>
            {employee.remote && <span className="badge">Удалённо</span>}
          </article>
        ))}
      </div>
    </>
  );
}
