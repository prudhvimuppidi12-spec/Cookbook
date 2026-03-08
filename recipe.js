const mongoose = require("mongoose")

const recipeSchema = new mongoose.Schema({

    name:String,
    instructions:String,

    ingredients:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Ingredient"
    }]

})

module.exports = mongoose.model("Recipe",recipeSchema)