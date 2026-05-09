import express from "express";
import db from '../db.js';


const todoRoutes = express.Router();

//get all todos for logged in user
todoRoutes.get('/', (req, res) => {
    const queryTodos = db.prepare(`SELECT * FROM todos WHERE user_id = ?`);
    const todos = queryTodos.all(req.userId);
    console.log(todos);

    res.send(todos);
});

//add new todo
todoRoutes.post('/', (req, res) => {
    const { todo } = req.body;
    const userId = req.userId;
    console.log(todo, userId);

    const insertTodo = db.prepare(`INSERT INTO todos (user_id, task) VALUES (?,?)`);
    const result = insertTodo.run(userId, todo);

    res.json('added');
});

//update a todo
todoRoutes.put('/:id', (req, res) => {

});

//remove a todo
todoRoutes.delete('/:id', (req, res) => {
    const userId = req.params.id;

    const deleteTodo = db.prepare(`DELETE FROM todos WHERE user_id = ?`);
    const result = deleteTodo.run(userId);

    res.json('deleted');

});

export default todoRoutes;
