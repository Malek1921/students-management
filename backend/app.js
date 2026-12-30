const express = require("express")
const cors = require("cors")

const app = express()
const studentRoutes = require("./routes/studentRoutes")

app.use(cors())
app.use(express.json())
app.use("/api/students", studentRoutes)
app.get("/health", (req,res)=>{
    res.json({message: "the app is running!"})
})

module.exports = app
