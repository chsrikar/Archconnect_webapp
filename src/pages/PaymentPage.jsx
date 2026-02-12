import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import PaymentCard from '../components/PaymentCard'

const PaymentPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { amount = 150000, type = 'Consultation Fee' } = location.state || {}
  
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  })

  const [upiId, setUpiId] = useState('')

  const handlePayment = () => {
    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      setShowSuccessModal(true)
      
      // Auto redirect after success
      setTimeout(() => {
        navigate(-1) // Go back to previous page
      }, 3000)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-white to-blueprint blueprint-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 fade-in">
            <h1 className="text-4xl font-bold text-primary text-architectural mb-2">
              Secure Payment
            </h1>
            <p className="text-gray-600">Complete your transaction safely</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Payment Form (Left - 2/3) */}
            <div className="lg:col-span-2">
              <div className="glass-card p-8 rounded-2xl shadow-architectural fade-in">
                <h2 className="text-2xl font-bold text-primary mb-6">Payment Details</h2>

                {/* Payment Method Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 border-2 rounded-xl transition-all ${
                        paymentMethod === 'card'
                          ? 'border-accent bg-accent bg-opacity-10'
                          : 'border-gray-200 hover:border-accent'
                      }`}
                    >
                      <div className="text-3xl mb-2">💳</div>
                      <div className="text-sm font-medium">Card</div>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-4 border-2 rounded-xl transition-all ${
                        paymentMethod === 'upi'
                          ? 'border-accent bg-accent bg-opacity-10'
                          : 'border-gray-200 hover:border-accent'
                      }`}
                    >
                      <div className="text-3xl mb-2">📱</div>
                      <div className="text-sm font-medium">UPI</div>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('netbanking')}
                      className={`p-4 border-2 rounded-xl transition-all ${
                        paymentMethod === 'netbanking'
                          ? 'border-accent bg-accent bg-opacity-10'
                          : 'border-gray-200 hover:border-accent'
                      }`}
                    >
                      <div className="text-3xl mb-2">🏦</div>
                      <div className="text-sm font-medium">Net Banking</div>
                    </button>
                  </div>
                </div>

                {/* Card Payment Form */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4 fade-in">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardDetails.cardNumber}
                        onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                        placeholder="1234 5678 9012 3456"
                        maxLength="19"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        value={cardDetails.cardName}
                        onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          value={cardDetails.expiryDate}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiryDate: e.target.value })}
                          placeholder="MM/YY"
                          maxLength="5"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="password"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                          placeholder="123"
                          maxLength="3"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI Payment Form */}
                {paymentMethod === 'upi' && (
                  <div className="space-y-4 fade-in">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        UPI ID
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@upi"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div className="bg-blueprint p-4 rounded-xl">
                      <p className="text-sm text-gray-600">
                        💡 <strong>Tip:</strong> You'll receive a payment request on your UPI app. Please approve it to complete the payment.
                      </p>
                    </div>
                  </div>
                )}

                {/* Net Banking */}
                {paymentMethod === 'netbanking' && (
                  <div className="space-y-4 fade-in">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Bank
                      </label>
                      <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent">
                        <option>State Bank of India</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                        <option>Bank of Baroda</option>
                        <option>Punjab National Bank</option>
                      </select>
                    </div>

                    <div className="bg-blueprint p-4 rounded-xl">
                      <p className="text-sm text-gray-600">
                        🔒 You will be redirected to your bank's secure login page to complete the payment.
                      </p>
                    </div>
                  </div>
                )}

                {/* Security Info */}
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-start space-x-3">
                    <div className="text-green-600 text-xl">🔒</div>
                    <div>
                      <p className="text-sm font-semibold text-green-800">Secure Payment</p>
                      <p className="text-xs text-green-700">
                        Your payment information is encrypted and secure. We use industry-standard SSL encryption.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Summary (Right - 1/3) */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <PaymentCard amount={amount} type={type} onPay={handlePayment} />

                <div className="glass-card p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-600">
                    By proceeding, you agree to our{' '}
                    <button className="text-accent hover:underline">Terms & Conditions</button>
                  </p>
                </div>

                <button
                  onClick={() => navigate(-1)}
                  className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                >
                  Cancel Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Processing Modal */}
      {isProcessing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center fade-in">
          <div className="bg-white p-8 rounded-3xl shadow-2xl text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-accent mx-auto mb-4"></div>
            <p className="text-xl font-semibold text-primary">Processing Payment...</p>
            <p className="text-sm text-gray-600 mt-2">Please wait</p>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center fade-in">
          <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-md">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-primary mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">
              Your payment of ₹{(amount * 1.18).toLocaleString('en-IN')} has been processed successfully.
            </p>
            <div className="bg-blueprint p-4 rounded-xl mb-4">
              <p className="text-sm text-gray-600">
                Transaction ID: <span className="font-mono font-semibold">TXN{Date.now()}</span>
              </p>
            </div>
            <p className="text-sm text-gray-500">
              Redirecting you back...
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default PaymentPage
