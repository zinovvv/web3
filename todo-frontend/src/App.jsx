// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage'; // Наш бывший TodoList
import TaskDetailPage from './pages/TaskDetailPage';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>To-Do List</h1>
      <Routes>
        {/* Маршрут для главной страницы */}
        <Route path="/" element={<HomePage />} />
        
        {/* Маршрут для страницы детального просмотра задачи */}
        <Route path="/task/:id" element={<TaskDetailPage />} />
      </Routes>
    </div>
  );
}

export default App;