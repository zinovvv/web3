// src/pages/TaskDetailPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

function TaskDetailPage() {
  // Состояние для хранения исходных данных задачи
  const [task, setTask] = useState(null);
  
  // Отдельные состояния для полей редактирования
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(''); // Для сообщений типа "Сохранено!"

  const { id } = useParams();
  const navigate = useNavigate(); // Хук для программной навигации

  // Эффект для загрузки данных задачи при первом рендере
  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await axios.get(`${API_URL}/${id}`);
        setTask(response.data);
        // Заполняем поля формы полученными данными
        setTitle(response.data.title);
        setDescription(response.data.description);
      } catch (error) {
        console.error('Ошибка при загрузке задачи:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  // Обработчик сохранения изменений
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      // Отправляем PUT-запрос с новыми title и description
      const updatedTaskData = { ...task, title, description };
      await axios.put(`${API_URL}/${id}`, updatedTaskData);
      setMessage('Изменения успешно сохранены!');
      
      // Через 2 секунды перенаправляем на главную страницу
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (error) {
      console.error('Ошибка при сохранении задачи:', error);
      setMessage('Не удалось сохранить изменения.');
    }
  };

  if (loading) return <p>Загрузка...</p>;
  if (!task) return <p>Задача не найдена</p>;

  return (
    <div className="task-detail-container">
      <form onSubmit={handleSave} className="todo-form">
        <h2>Редактирование задачи</h2>
        
        <label htmlFor="title">Название:</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        
        <label htmlFor="description">Описание:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        
        <p>Статус: <strong>{task.isCompleted ? 'Выполнено' : 'В работе'}</strong></p>
        
        <div className="form-actions">
            <button type="submit">Сохранить изменения</button>
            <Link to="/" className="cancel-link">Отмена</Link>
        </div>
        
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
}

export default TaskDetailPage;