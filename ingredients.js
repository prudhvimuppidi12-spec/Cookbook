const express = require("express")
const router = express.Router()

const Ingredient = require("../models/ingredient")

router.get("/", async(req,res)=>{

    const ingredients = await Ingredient.find()
    res.render("ingredients/index",{ingredients})

})

router.post("/", async(req,res)=>{

    await Ingredient.create(req.body)
    res.redirect("/ingredients")

})

module.exports = router