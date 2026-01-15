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

app.listen(3000, ()=> console.log("AveroWork
                                  Running"));
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Create Escrow
app.post("/escrow/create", async (req,res)=>{
 const { job_id, client_id, freelancer_id, amount, paystack_ref } = req.body;

 const platform_fee = amount * 0.10;
 const freelancer_amount = amount * 0.90;

 try {
   const result = await pool.query(
     `INSERT INTO escrow_transactions (job_id, client_id, freelancer_id, amount, platform_fee, freelancer_amount, status, paystack_reference)
      VALUES ($1,$2,$3,$4,$5,$6,'locked',$7) RETURNING *`,
     [job_id, client_id, freelancer_id, amount, platform_fee, freelancer_amount, paystack_ref]
   );

   res.json({ status: "locked", transaction: result.rows[0] });
 } catch(err) {
   console.error(err);
   res.status(500).send("DB Error");
 }
});
