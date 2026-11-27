import express from "express";
import helmet from "helmet";
import cors from 'cors';
import rateLimit from "express-rate-limit";

const app = express();
const port = 3000;
const rateLimitSeconds = 30;

const router = express.Router();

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

let cars = [
    {id:1, make:"Toyota", model: "Camry", year:2022, price:20000},
    {id:2, make:"Tesla", model: "Model S", year:2023, price:25000},
    {id:3, make:"Ford", model: "F-150", year:2021, price:35000}
]

app.get("/", (req,res) => {

    res.send("Hello from the Cars API!");

});

router.get("/", (req,res) => {

    res.json(cars);

});

router.get("/:id", (req,res) => {
    const id = req.params.id;
    const car = cars.find((c) => c.id === Number(id))

    if(!car) {
        return res.status(404).send("Car not found!");
    }

    res.json(car);

})

router.post("/", (req, res) => {

    const {make,model,year,price} = req.body;

    if (!make || !model || !year || !price) {
        return res.status(400).json({error:"Missing Fields"})
    }

    const newCar = {
        id: cars.length + 1,
        make,
        model,
        year: Number(year),
        price: Number(price)
    }

    cars.push(newCar);
    res.status(201).json(newCar)

});

router.put("/:id", (req,res) => {

    const id = req.params.id;
    const carIndex = cars.findIndex((c) => c.id === Number(id));

    if(carIndex === -1) {
        res.status(404).send("Car not found!");
    }

    const {make,model,year,price} = req.body;

    if(make) {cars[carIndex].make = make;}
    if(model) {cars[carIndex].model = model;}
    if(year) {cars[carIndex].year = Number(year);}
    if(price) {cars[carIndex].price = Number(price);}

    res.json(cars[carIndex]);

});

router.delete("/:id", (req,res) => {
    const id = req.params.id;
    const carIndex = cars.findIndex((c) => c.id === Number(id))

    if(carIndex === -1) {
        return res.status(404).send("Car not found!");
    }

    const deleted = cars.splice(carIndex,1)[0];

    res.send(`Deleted car ${deleted}`);
});



app.use("/api/v1/cars",router);
app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));