const { Schema, model } = require("mongoose");

const ProductSchema = new Schema({
    title:{
        type: String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    description:{
        type:String
    },
    image:{
        type:String,
        default:null
    }
},{timestamps:true})

const Product = model('Product',ProductSchema)
module.exports = Product