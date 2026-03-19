const express = require("express")

const { createPaymentIntent } = require("../controllers/paymentController")

const paymentRoute = express.Router()

paymentRoute.route("/create-payment-intent").post(createPaymentIntent)

module.exports = paymentRoute