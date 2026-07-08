const express = require("express")

const app = express()

app.get("/", (req, res) => {
    res.send("Localhostda loyihamni ochdim")
})

app.get("/user", (req, res) => {
    res.json(
        [
            {
                first_name: "O'tkirbek",
                last_name: "Abdumajidov",
                age: 5
            },
            {
                first_name: "O'tkirbek",
                last_name: "Abdumajidov",
                age: 5
            },
            {
                first_name: "O'tkirbek",
                last_name: "Abdumajidov",
                age: 5
            }
        ]
    )
})


app.get("/about", (req, res) => {
    res.status(200).send("okey")
})

app.listen(3004, () => {
    console.log("server ishga tushdi");
})