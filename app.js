const express = require("express");
const app = express();

app.get("/" , (req , res) => {
    res.send("Mission Complete");
});

app.get("/donor" , (req,res)=> {
    res.send("Blood Donor");
});

app.get("/hospitals" , (req , res) => {
    res.send("Hospitals near you");
});

app.get("/blood-banks" , (req , res) => {
    res.send("Blood Banks near you");

});



app.listen(5000 , () => {
    
    console.log("server is listening on 5000");
});