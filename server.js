const express = require('express');
const app = express();
app.use(express.json());

// Health Check
app.get("/", (req,res)=>{
 res.send("AveroWork Core Ledger Active");
});

// Create Escrow
app.post("/escrow/create", (req,res)=>{
 const { job_id, amount } = req.body;

 const platform_fee = amount * 0.10;
 const freelancer_amount = amount * 0.90;

 res.json({
   status:"locked",
   job_id,
   platform_fee,
   freelancer_amount
 });
});

app.listen(3000, ()=> console.log("AveroWork Running"));
