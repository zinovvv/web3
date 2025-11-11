// src/components/HomePage.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Импортируем Link для навигации
import TodoForm from './TodoForm';

const API_URL = 'http://localhost:5000/api/tasks';

function HomePage() {
  const [tasks, setTasks] = useState([]);

  // Функция для загрузки всех задач с сервера
  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Ошибка при загрузке задач:", error);
    }
  };

  // useEffect для вызова fetchTasks один раз при монтировании компонента
  useEffect(() => {
    fetchTasks();
  }, []);

  // Обработчик создания новой задачи
  const handleTaskCreated = async (newTaskData) => {
    try {
      const response = await axios.post(API_URL, newTaskData);
      setTasks([...tasks, response.data]);
    } catch (error){
      console.error("Ошибка при создании задачи:", error);
    }
  };
  
  // Обработчик удаления задачи
  const handleDeleteTask = async (taskId) => {
    try {
      await axios.delete(`${API_URL}/${taskId}`);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (error) {
      console.error("Ошибка при удалении задачи:", error);
    }
  };

  // Обработчик изменения статуса задачи
  const handleToggleStatus = async (task) => {
    try {
      const updatedTaskData = { ...task, isCompleted: !task.isCompleted };
      const response = await axios.put(`${API_URL}/${task.id}`, updatedTaskData);
      setTasks(tasks.map(t => (t.id === task.id ? response.data : t)));
    } catch (error) {
      console.error("Ошибка при обновлении задачи:", error);
    }
  };

  return (
    <div className="todo-list-container">
      <TodoForm onTaskCreated={handleTaskCreated} />
      
      <div className="todo-list">
        <h2>Список задач</h2>
        {tasks.length > 0 ? (
          <ul>
            {tasks.map(task => (
              <li key={task.id} className={task.isCompleted ? 'completed' : ''}>
                <div className="task-content">
                  {/* Заголовок теперь является ссылкой на детальную страницу */}
                  <Link to={`/task/${task.id}`} className="task-link">
                    <h3>{task.title}</h3>
                  </Link>
                  <p>{task.description}</p>
                  <small>Статус: {task.isCompleted ? 'Выполнено' : 'В работе'}</small>
                </div>
                
                <div className="task-actions">
                  <button onClick={() => handleToggleStatus(task)}>
                    {task.isCompleted ? 'Вернуть в работу' : 'Завершить'}
                  </button>
                  <button onClick={() => handleDeleteTask(task.id)} className="delete-btn">
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>Задач пока нет. Добавьте первую!</p>
        )}
      </div>
    </div>
  );
}

export default HomePage;