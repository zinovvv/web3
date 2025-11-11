const { Pool } = require('pg');

// Создаем пул соединений с базой данных
const pool = new Pool({
    user: 'task_user',
    host: 'localhost',
    database: 'task_db',
    password: 'secret',
    port: 5432,
});

const db = {
    getAllTasks: async () => {
        const result = await pool.query('SELECT * FROM tasks ORDER BY id ASC');
        return result.rows;
    },
    getTaskById: async (id) => {
        const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
        return result.rows[0];
    },
    createTask: async ({ title, description }) => {
        const result = await pool.query(
            'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
            [title, description]
        );
        return result.rows[0];
    },
    updateTask: async (id, { title, description, isCompleted }) => {
        const result = await pool.query(
            'UPDATE tasks SET title = $1, description = $2, "isCompleted" = $3 WHERE id = $4 RETURNING *',
            [title, description, isCompleted, id]
        );
        return result.rows[0];
    },
    deleteTask: async (id) => {
        const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);
        return result.rows[0];
    },
};

module.exports = db;