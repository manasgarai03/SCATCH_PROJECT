const express = require('express');
const router = express.Router();
const ownerModel = require('../models/owner-model');

router.get('/', (req, res) => {
    res.send("hey its's working");
});

if(process.env.NODE_ENV === "development"){
    router.post("/create", function(req, res){
        res.send("Creating owner...");
    });
}
module.exports = router;