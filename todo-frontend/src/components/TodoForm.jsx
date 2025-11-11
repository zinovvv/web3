// src/components/TodoForm.jsx

import React, { useState } from 'react';

function TodoForm({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Предотвращаем стандартное поведение формы (перезагрузку страницы)
    if (!title) {
      alert('Название задачи не может быть пустым!');
      return;
    }

    // Вызываем функцию, переданную из родительского компонента
    onTaskCreated({ title, description });

    // Очищаем поля формы
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <h3>Добавить новую задачу</h3>
      <input
        type="text"
        placeholder="Название задачи"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Описание задачи"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      <button type="submit">Добавить</button>
    </form>
  );
}

export default TodoForm;