const { text } = require('express');
const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    Image: String,
    Name: String,
    Price: Number,
    Description: {
        type: Number,
         default: 0,
    },
    bgcolor: String,
    panelcolor: String,
    textcolor: String,
})

module.exports = mongoose.model("product", productSchema);