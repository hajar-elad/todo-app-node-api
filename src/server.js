import express from 'express';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    
    res.send();
});

app.use('/auth', authRoutes);
app.use('/todos', todoRoutes);

app.listen(PORT, () => {
    
    console.log(`listening on PORT ${PORT}`);
});