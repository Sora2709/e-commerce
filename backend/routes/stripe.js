import express from 'express'
import Stripe from 'stripe'
import { auth } from '../middleware/auth.js'
import Order from '../models/Order.js'

const router = express.Router()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

// Create payment intent
router.post('/create-payment-intent', auth, async (req, res) => {
  try {
    const { items } = req.body

    // Calculate order amount
    const calculateOrderAmount = (items) => {
      return Math.round(items.reduce((total, item) => total + item.price * item.quantity, 0) * 100) // Convert to cents
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: calculateOrderAmount(items),
      currency: 'usd',
      metadata: {
        userId: req.user._id.toString(),
      },
    })

    res.send({
      clientSecret: paymentIntent.client_secret,
    })
  } catch (error) {
    console.error('Stripe error:', error)
    res.status(500).json({ message: error.message })
  }
})

// Create order after successful payment
router.post('/create-order', auth, async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, paymentResult, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' })
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      paymentResult,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    })

    const createdOrder = await order.save()
    res.status(201).json(createdOrder)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router