const express = require("express")
const mongoose = require("mongoose")

const app = express()

const recipesController = require("./controllers/recipes")
const ingredientsController = require("./controllers/ingredients")

app.use(express.urlencoded({extended:true}))
app.set("view engine","ejs")

mongoose.connect("mongodb://127.0.0.1:27017/cookbookDB")
.then(()=>console.log("MongoDB Connected"))

app.use("/recipes",recipesController)
app.use("/ingredients",ingredientsController)

app.listen(3000,()=>{
    console.log("Server running on port 3000")
})