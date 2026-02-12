import React from 'react'

const PaymentCard = ({ amount, type, onPay }) => {
  return (
    <div className="glass-card p-6 rounded-2xl shadow-architectural">
      <h3 className="text-xl font-semibold text-primary mb-4">Payment Details</h3>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Payment Type:</span>
          <span className="font-medium text-primary">{type}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Amount:</span>
          <span className="font-bold text-xl text-accent">₹{amount.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">GST (18%):</span>
          <span className="font-medium text-primary">₹{(amount * 0.18).toLocaleString('en-IN')}</span>
        </div>
        <div className="border-t-2 border-gray-200 pt-2 flex justify-between">
          <span className="font-semibold text-gray-700">Total:</span>
          <span className="font-bold text-2xl text-primary">₹{(amount * 1.18).toLocaleString('en-IN')}</span>
        </div>
      </div>

      <button
        onClick={onPay}
        className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform btn-hover"
      >
        Proceed to Pay
      </button>
    </div>
  )
}

export default PaymentCard
