import React, { useState } from 'react'

const cart = [
  { name: "stylish jacket", size: "m", color: "black", Price: 124, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80" },
  { name: "stylish pant", size: "l", color: "white", Price: 144, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=200&q=80 " },
]

const totalPrice = 268
const COD_CHARGE = 49

const CheckOut = () => {
  const [paymentMethod, setPaymentMethod] = useState("UPI") // UPI ya COD
  const [upiId, setUpiId] = useState("")
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    pinCode: "",
    country: "India",
    phone: ""
  })

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value })
  }

  // 1. UPI PAYMENT - Razorpay se
  const handlePayWithUPI = (e) => {
    e.preventDefault()

    // Real me order_id backend se aayega, abhi test ke liye aise khol raha hu
    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID, // teri key
      amount: totalPrice * 100, // paise me - 268 Rs = 26800
      currency: "INR",
      name: "My Apparel Store",
      description: "Jacket + Pant",
      // order_id: "order_XXXX", // backend se aayega
      prefill: {
        name: shippingAddress.firstName,
        contact: shippingAddress.phone,
      },
      theme: { color: "#000000" },
      handler: function (response) {
        alert("Payment Success! ID: " + response.razorpay_payment_id)
        setOrderPlaced(true)
      },
      modal: {
        ondismiss: function () {
          console.log("Payment band kar diya")
        }
      }
    }

    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  // 2. COD - Payment nahi, bas order confirm
  const handlePlaceCODOrder = (e) => {
    e.preventDefault()
    alert(`COD Order Placed! Total: ₹${totalPrice + COD_CHARGE} `)
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <div className="max-w-7xl mx-auto py-20 px-6 text-center">
        <h2 className="text-3xl font-bold">✅ Order Placed!</h2>
        <p className="mt-2">Thank you {shippingAddress.firstName},Order Confirmed.</p>
        <p className="mt-1">Payment Method: {paymentMethod} {paymentMethod === "COD" ? `- ₹${totalPrice + COD_CHARGE} ` : `- ₹${totalPrice} paid`}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6">
      {/* LEFT - Address + Payment */}
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-2xl uppercase mb-6">Checkout</h2>

        <form onSubmit={paymentMethod === "UPI" ? handlePayWithUPI : handlePlaceCODOrder}>
          <h3 className="text-lg mb-4">Delivery Address</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input name="firstName" placeholder="First Name" value={shippingAddress.firstName} onChange={handleChange} className="w-full p-2 border rounded" required />
            <input name="lastName" placeholder="Last Name" value={shippingAddress.lastName} onChange={handleChange} className="w-full p-2 border rounded" required />
          </div>
          <input name="address" placeholder="Full Address" value={shippingAddress.address} onChange={handleChange} className="w-full p-2 border rounded mb-4" required />
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input name="city" placeholder="City" value={shippingAddress.city} onChange={handleChange} className="w-full p-2 border rounded" required />
            <input name="pinCode" placeholder="PinCode" value={shippingAddress.pinCode} onChange={handleChange} className="w-full p-2 border rounded" required />
          </div>
          <input name="phone" placeholder="Phone Number" value={shippingAddress.phone} onChange={handleChange} className="w-full p-2 border rounded mb-6" required />

          {/* PAYMENT TABS - UPI / COD */}
          <h3 className="text-lg mb-3">Payment Method</h3>
          <div className="flex gap-2 mb-4">
            <button type="button" onClick={() => setPaymentMethod("UPI")}
              className={`flex-1 py-3 border rounded ${paymentMethod === "UPI" ? "bg-black text-white" : "bg-white"}`}>
              UPI - FREE Delivery
            </button>
            <button type="button" onClick={() => setPaymentMethod("COD")}
              className={`flex-1 py-3 border rounded ${paymentMethod === "COD" ? "bg-black text-white" : "bg-white"}`}>
              COD - + ₹49
            </button>
          </div>

          {/* UPI WALA TAB */}
          {paymentMethod === "UPI" && (
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">UPI ID (optional)</label>
              <input value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="ex: 98765@okhdfcbank" className="w-full p-2 border rounded" />
              <p className="text-xs text-gray-500 mt-1">GPay / PhonePe / Paytm </p>
            </div>
          )}

          {/* COD WALA TAB */}
          {paymentMethod === "COD" && (
            <div className="bg-yellow-50 p-3 rounded mb-4 text-sm">
            </div>
          )}

          <button type="submit" className="w-full bg-black text-white py-3 rounded">
            {paymentMethod === "UPI" ? `Pay ₹${totalPrice} with UPI` : `Place COD Order - ₹${totalPrice + COD_CHARGE}`}
          </button>
        </form>
      </div>

      {/* RIGHT - Order Summary */}
      <div className="bg-white rounded-lg p-6 h-fit">
        <h3 className="text-lg mb-4">Order Summary</h3>
        {cart.map((item, i) => (
          <div key={i} className="flex gap-4 mb-4">
            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
            <div>
              <p>{item.name}</p>
              <p className="text-sm text-gray-500">{item.size} / {item.color}</p>
              <p>₹{item.Price}</p>
            </div>
          </div>
        ))}
        <hr />
        <div className="flex justify-between mt-3"><span>Subtotal</span><span>₹{totalPrice}</span></div>
        <div className="flex justify-between mt-1"><span>Delivery</span><span>{paymentMethod === "UPI" ? "FREE" : "₹49"}</span></div>
        <div className="flex justify-between font-bold mt-2 text-lg">
          <span>Total</span><span>₹{paymentMethod === "UPI" ? totalPrice : totalPrice + COD_CHARGE}</span>
        </div>
      </div>
    </div>
  )
}

export default CheckOut