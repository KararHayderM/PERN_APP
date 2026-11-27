import express from "express";


const router = express.Router();

let cars = [
    {id:1, make:"Toyota", model: "Camry", year:2022, price:20000},
    {id:2, make:"Tesla", model: "Model S", year:2023, price:25000},
    {id:3, make:"Ford", model: "F-150", year:2021, price:35000}
]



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

export default router;