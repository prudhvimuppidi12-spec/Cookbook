const express = require("express")
const router = express.Router()

const Recipe = require("../models/recipe")
const Ingredient = require("../models/ingredient")

router.get("/", async(req,res)=>{

    const recipes = await Recipe.find()
    res.render("recipes/index",{recipes})

})

router.get("/new", async(req,res)=>{

    const ingredients = await Ingredient.find()
    res.render("recipes/new",{ingredients})

})

router.post("/", async(req,res)=>{

    await Recipe.create(req.body)
    res.redirect("/recipes")

})

router.get("/:id", async(req,res)=>{

    const recipe = await Recipe.findById(req.params.id)
    .populate("ingredients")

    res.render("recipes/show",{recipe})

})

router.get("/:id/edit", async(req,res)=>{

    const recipe = await Recipe.findById(req.params.id)
    const ingredients = await Ingredient.find()

    res.render("recipes/edit",{recipe,ingredients})

})

router.post("/:id/update", async(req,res)=>{

    await Recipe.findByIdAndUpdate(req.params.id,req.body)
    res.redirect("/recipes")

})

router.post("/:id/delete", async(req,res)=>{

    await Recipe.findByIdAndDelete(req.params.id)
    res.redirect("/recipes")

})

module.exports = router