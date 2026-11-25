import http from "http";
import express from "express";


const app = express();
const port = 3000;

const router = express.Router();
app.use(express.json())

let cars = [
    {id:1, make:"Toyota", model: "Camry", year:2022, price:20000},
    {id:2, make:"Tesla", model: "Model S", year:2023, price:25000},
    {id:3, make:"Ford", model: "F-150", year:2021, price:35000}
]

app.get("/", (req,res) => {

    res.send("Hello from the Cars API!");

});

router.get("/", (req,res) => {

    res.send("All Cars");

});

router.post("/", (req, res) => {

    res.send("New Car");

});

router.put("/:id", (req,res) => {

    res.send("Update Car");

});

router.delete("/:id", (req,res) => {
    res.send("Delete car");
});

router.get("/:id", (req,res) => {
    res.send("Get car")
})

app.use("/api/v1/cars",router);
app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));