const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const razorpay = new Razorpay({
    key_id: "YOUR_KEY_ID",
    key_secret: "YOUR_SECRET_KEY"
});

app.post("/create-order", async (req, res) => {

    const options = {
        amount: 50000,
        currency: "INR"
    };

    try {

        const order = await razorpay.orders.create(options);

        res.json(order);

    } catch (error) {

        res.status(500).send("Error creating order");
    }

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});