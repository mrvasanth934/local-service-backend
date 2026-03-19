const Stripe = require('stripe')
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const { errorResponse, failiureResposne, successResposne } = require("../utils/response")

const createPaymentIntent = async (req, res) => {
    try {
        const { amount } = req.body

        if (!amount) {
            return failiureResposne(res, "Enter amount")
        }

        const amountInPaisa = amount * 100

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amountInPaisa,
            currency: "inr",
            automatic_payment_methods: { enabled: true },
        })

        if (paymentIntent) {
            return successResposne(res, "client_secret", {
                clientSecret: paymentIntent.client_secret
            })
        }

        return failiureResposne(res, "Can't create payment intent")

    } catch (error) {
        return errorResponse(res, "Error from create payment intent", error.message)
    }
}

module.exports = { createPaymentIntent }