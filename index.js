import express from 'express';
import projectRouter from './routes/projectRoutes.js';


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

    app.use('/', projectRouter);

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    
})


