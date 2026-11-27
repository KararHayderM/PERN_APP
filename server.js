import http from "http";
import express from "express";
import { json } from "stream/consumers";
import { nextTick } from "process";


const app = express();
const port = 3000;

const router = express.Router();

app.use(express.json())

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
        res.status(400).json({error:"Missing Fields"})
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
    const carIndex = cars.findIndex((c) => c.id === id);

    if(carIndex === -1) {
        res.status(404).send("Car not found!");
    }

    const {make,model,year,price} = req.body;

    if(make) {cars[carIndex].make = make;}
    if(model) {cars[carIndex].model = model;}
    if(year) {cars[carIndex].year = Number(year);}
    if(price) {cars[carIndex].price = Number(price);}

    res.json(car[carIndex]);

});

router.delete("/:id", (req,res) => {
    const id = req.params.id;
    const carIndex = cars.findIndex((c) => c.id === Number(id))

    if(carIndex === -1) {
        return res.status(404).send("Car not found!");
    }

    cars.splice(car);

    res.send(`Deleted car ${car}`);
});



app.use("/api/v1/cars",router);
app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));