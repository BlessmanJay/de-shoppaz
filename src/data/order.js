const require = require;

// ======================================================
const express = require("express");

const app = express();

app.use(express.json());

// Create an API endpoint
app.get("/api/orders", (req, res) => {
  const orders = [
    { id: 1, customer: "Mike", amount: 4000, status: "pending" },
    { id: 2, customer: "John", amount: 10000, staus: "delivered" },
  ];

  res.json(orders);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
