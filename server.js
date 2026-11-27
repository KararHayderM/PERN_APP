import express from "express";
import helmet from "helmet";
import cors from 'cors';
import rateLimit from "express-rate-limit";

import carsRoute from './routes/cars.js';

const app = express();
const port = 3000;
const rateLimitSeconds = 30;

const limiter = rateLimit({
    windowMs: rateLimitSeconds * 1000, // seconds to ms conversion
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        status: 429,
        error: 'Too many requests, please try again later.',
    },
});


app.use(helmet());
app.use(cors({

    origin: `http://localhost:${port}`,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],

}));
app.use(limiter);
app.use(express.json({limit:'10kb'}));

app.use((req,res,next) => {
    const timestamp = new Date().toISOString();

    console.log(`[${timestamp}] ${req.method} ${req.url}`);

    next();

})

app.get("/", (req,res) => {

    res.send("Hello from the Cars API!");

});


app.use("/api/v1/cars",carsRoute);
app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));