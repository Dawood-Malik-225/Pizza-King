import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { orderService, paymentService } from '../services';
import { formatCurrency } from '../utils/formatDate';
import {
  CreditCard, Banknote, CheckCircle, Loader, ArrowLeft, Clock,
  MapPin, Phone, Mail, Shield, Lock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const { items, totalAmount, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderData, setOrderData] = useState(null);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', address: '', notes: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      setError('Please fill all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const orderPayload = {
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address
        },
        items: items.map(item => ({
          menuItemId: item.menuItemId || item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        subtotal: totalAmount,
        deliveryFee: 0,
        total: totalAmount,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
        status: 'pending',
        notes: formData.notes
      };

      const res = await orderService.create(orderPayload);
      setOrderData(res.data.order);

      if (paymentMethod === 'card') {
        setLoading(true);
        try {
          const intentRes = await paymentService.createIntent(totalAmount, res.data.order._id);
          window.location.href = `https://checkout.stripe.com/pay/${intentRes.data.clientSecret}`;
        } catch (stripeErr) {
          setError('Payment initialization failed. Order created with COD.');
          setPaymentMethod('cod');
        }
      }

      setStep(2);
      if (paymentMethod === 'cod') {
        clearCart();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && step === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 pt-24 pb-20 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="text-8xl mb-6">🍕</div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add some items to your cart to checkout</p>
          <Link to="/menu">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-bold text-lg">
              Browse Menu
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/menu" className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 mb-6">
            <ArrowLeft className="w-5 h-5" /> Back to Menu
          </Link>

          <h1 className="text-4xl font-black text-gray-900 mb-8">Checkout</h1>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              {step === 1 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <MapPin className="w-6 h-6 text-orange-500" /> Delivery Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors" placeholder="John Doe" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors" placeholder="john@example.com" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors" placeholder="+1 555 123 4567" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Delivery Address *</label>
                        <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors" placeholder="123 Main St, City, State" required />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Special Instructions</label>
                        <textarea name="notes" value={formData.notes} onChange={handleInputChange} className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors h-24 resize-none" placeholder="Any special requests..." />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <CreditCard className="w-6 h-6 text-orange-500" /> Payment Method
                    </h2>
                    <div className="space-y-4">
                      <motion.button
                        onClick={() => setPaymentMethod('card')}
                        className={`w-full flex items-center gap-4 p-6 border-2 rounded-xl transition-all ${paymentMethod === 'card' ? 'border-orange-500 bg-orange-50 shadow-lg' : 'border-gray-200 hover:border-orange-300'}`}
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                          <CreditCard className="w-7 h-7 text-white" />
                        </div>
                        <div className="text-left flex-1">
                          <p className="font-bold text-lg text-gray-900">Credit/Debit Card</p>
                          <p className="text-sm text-gray-500">Secure payment with Stripe</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 ${paymentMethod === 'card' ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}`}>
                          {paymentMethod === 'card' && <CheckCircle className="w-6 h-6 text-white" />}
                        </div>
                      </motion.button>

                      <motion.button
                        onClick={() => setPaymentMethod('cod')}
                        className={`w-full flex items-center gap-4 p-6 border-2 rounded-xl transition-all ${paymentMethod === 'cod' ? 'border-orange-500 bg-orange-50 shadow-lg' : 'border-gray-200 hover:border-orange-300'}`}
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-md">
                          <Banknote className="w-7 h-7 text-white" />
                        </div>
                        <div className="text-left flex-1">
                          <p className="font-bold text-lg text-gray-900">Cash on Delivery</p>
                          <p className="text-sm text-gray-500">Pay when you receive your order</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 ${paymentMethod === 'cod' ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}`}>
                          {paymentMethod === 'cod' && <CheckCircle className="w-6 h-6 text-white" />}
                        </div>
                      </motion.button>
                    </div>
                  </div>

                  {error && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl flex items-center gap-2">
                      <Shield className="w-5 h-5" /> {error}
                    </motion.div>
                  )}

                  <motion.button
                    onClick={handlePlaceOrder}
                    disabled={!paymentMethod || !formData.name || !formData.email || !formData.phone || !formData.address || loading}
                    className={`w-full py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${paymentMethod && formData.name && formData.email && formData.phone && formData.address ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:opacity-90 shadow-lg' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                    whileHover={paymentMethod ? { scale: 1.02 } : {}}
                    whileTap={paymentMethod ? { scale: 0.98 } : {}}
                  >
                    {loading ? <Loader className="w-6 h-6 animate-spin" /> : <Lock className="w-6 h-6" />}
                    {loading ? 'Processing...' : 'Place Order'}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-lg p-12 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                  </motion.div>
                  <h2 className="text-3xl font-black text-gray-900 mb-4">Order Placed Successfully!</h2>
                  <p className="text-gray-600 mb-6">Your order ID is <span className="font-bold text-orange-600">{orderData?.orderId}</span></p>
                  <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
                    <h3 className="font-bold text-gray-900 mb-4">Order Details</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Order ID</span>
                        <span className="font-medium">{orderData?.orderId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Payment Method</span>
                        <span className="font-medium">{paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Total</span>
                        <span className="font-bold text-orange-600 text-lg">{formatCurrency(totalAmount)}</span>
                      </div>
                    </div>
                  </div>
                  <Link to="/menu">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-bold text-lg">
                      Continue Shopping
                    </motion.button>
                  </Link>
                </motion.div>
              )}
            </div>

            <div className="lg:w-96">
              <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-32">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-gray-900">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-xl font-black text-gray-900 pt-3 border-t">
                    <span>Total</span>
                    <span className="text-orange-600">{formatCurrency(totalAmount)}</span>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span>Your order is secure and encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;