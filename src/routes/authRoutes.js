import express from "express";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../db.js';

const authRoutes = express.Router();

//register new user endpoint /auth/register
authRoutes.post('/register', (req, res) => {
    const { username, password } = req.body;

    const hashedPassword = bcrypt.hashSync(password, 8);

    // save the new user and hashed password to the db
    try {
        const insertUser = db.prepare(`INSERT INTO users (username, password) VALUES (?, ?)`);
        const result = insertUser.run(username, hashedPassword);

        const insertTodo = db.prepare(`INSERT INTO todos (user_id, task) VALUES (?,?)`);
        const defaultTodo = insertTodo.run(result.lastInsertRowid, 'Your first todo :)!');

        // create a token
        const token = jwt.sign({ id: result.lastInsertRowid }, process.env.JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, username });
    } catch (error) {
        console.log(error.message);
        res.sendStatus(503);
    }
});

authRoutes.post('/login', (req, res) => {
    const { username, password } = req.body;
    const getUser = db.prepare(`SELECT * FROM users WHERE username = ?`);
    const user = getUser.get(username);

    if (!user) {
        return res.status(403).send({
            message: 'User not found!'
        });
    }

    //hash inserted password nd compare it to stored one

    const passwordIsValid = bcrypt.compareSync(password, user.password)
    // if the password does not match, return out of the function
    if (!passwordIsValid) {
        return res.status(401).send({ message: "Invalid password" })
    }

    // then we have a successful authentication
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token , password});

});

export default authRoutes;
