const express = require('express');
const cors = require('cors'); // 1. Импортируем пакет
const db = require('./db');

const app = express();
const PORT = 5000;

app.use(cors()); // 2. Включаем CORS для всех запросов. 
app.use(express.json());

// --- РЕАЛИЗАЦИЯ ЭНДПОИНТОВ C БАЗОЙ ДАННЫХ ---

// GET /api/tasks - Получение списка всех задач
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await db.getAllTasks();
    res.status(200).json(tasks);
  } catch (error) {
    console.error('ОШИБКА в GET /api/tasks:', error); 
    
    res.status(500).json({ message: "Ошибка на стороне сервера" }); // Можно временно убрать объект error из ответа
  }
});

// GET /api/tasks/:id - Получение одной задачи по ID
app.get('/api/tasks/:id', async (req, res) => {
    try {
        const task = await db.getTaskById(req.params.id);
        if (task) {
            res.status(200).json(task);
        } else {
            res.status(404).json({ message: "Задача с таким ID не найдена" });
        }
    } catch (error) {
        console.error('ОШИБКА в GET /api/tasks:', error); 

        res.status(500).json({ message: "Ошибка на стороне сервера", error });
    }
});

// POST /api/tasks - Создание новой задачи
app.post('/api/tasks', async (req, res) => {
    try {
        const newTask = await db.createTask(req.body);
        res.status(201).json(newTask);
    } catch (error) {
        console.error('ОШИБКА в POST /api/tasks:', error); 

        res.status(500).json({ message: "Ошибка на стороне сервера", error });
    }
});

// PUT /api/tasks/:id - Обновление существующей задачи
app.put('/api/tasks/:id', async (req, res) => {
    try {
        const updatedTask = await db.updateTask(req.params.id, req.body);
        if (updatedTask) {
            res.status(200).json(updatedTask);
        } else {
            res.status(404).json({ message: "Задача с таким ID не найдена" });
        }
    } catch (error) {
        console.error('ОШИБКА в PUT /api/tasks:', error); 
        res.status(500).json({ message: "Ошибка на стороне сервера", error });
    }
});

// DELETE /api/tasks/:id - Удаление задачи
app.delete('/api/tasks/:id', async (req, res) => {
    try {
        const deletedTask = await db.deleteTask(req.params.id);
        if (deletedTask) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: "Задача с таким ID не найдена" });
        }
    } catch (error) {
        console.error('ОШИБКА в DELETE /api/tasks:', error); 

        res.status(500).json({ message: "Ошибка на стороне сервера", error });
    }
});

// Запускаем сервер и выводим сообщение в консоль
app.listen(PORT, () => {
    console.log(`Сервер успешно запущен на порте ${PORT}`);
});