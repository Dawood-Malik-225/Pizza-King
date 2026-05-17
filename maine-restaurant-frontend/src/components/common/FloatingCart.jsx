import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, Banknote, CheckCircle, Loader } from 'lucide-react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatDate';
import { useAuth } from '../../context/AuthContext';
import { orderService, paymentService } from '../../services';

const cardElementOptions = {
  style: {
    base: {
      fontSize: '16px',
      color: '#1f2937',
      fontFamily: 'system-ui, sans-serif',
      '::placeholder': { color: '#9ca3af' }
    },
    invalid: { color: '#ef4444' }
  }
};

const FloatingCart = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;
  const { items, totalAmount, totalItems, isCartOpen, closeCart, openCart, removeItem, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();
  const [step, setStep] = useState('cart');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isCartOpen) {
      setStep('cart');
      setOrderSuccess(null);
      setError('');
      if (user?.role === 'user') {
        setForm(prev => ({ ...prev, name: user.name || '', email: user.email || '' }));
      }
    }
  }, [isCartOpen]);

  const isFormValid = form.name && form.email && form.phone && form.address;

  const handlePlaceOrder = async () => {
    if (!isFormValid) { setError('Please fill all fields'); return; }
    setProcessing(true);
    setError('');

    const orderData = {
      customer: { name: form.name, email: form.email, phone: form.phone, address: form.address },
      items: items.map(i => ({ name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
      subtotal: totalAmount,
      deliveryFee: totalAmount >= 30 ? 0 : 3.99,
      total: totalAmount >= 30 ? totalAmount : totalAmount + 3.99,
      paymentMethod: paymentMethod === 'card' ? 'card' : 'cod',
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
      status: 'pending'
    };

    try {
      if (paymentMethod === 'card') {
        if (!stripe || !elements) { setError('Payment system loading...'); setProcessing(false); return; }
        const payRes = await paymentService.createIntent(orderData.total, '');
        const { clientSecret } = payRes.data;
        const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
          payment_method: { card: elements.getElement(CardElement), billing_details: { name: form.name, email: form.email } }
        });
        if (stripeError) { setError(stripeError.message); setProcessing(false); return; }
        if (paymentIntent.status === 'succeeded') {
          orderData.paymentStatus = 'paid';
          orderData.stripePaymentId = paymentIntent.id;
        }
      }
      const orderRes = await orderService.create(orderData);
      setOrderSuccess(orderRes.data.order || { orderId: 'PK' + Date.now() });
      clearCart();
      setStep('success');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Order failed');
    } finally {
      setProcessing(false);
    }
  };

  if (!isCartOpen) {
    return (
      <motion.button
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-full shadow-2xl flex items-center gap-3"
        onClick={openCart}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      >
        <div className="relative">
          <ShoppingBag className="w-7 h-7" />
          {totalItems > 0 && (
            <motion.span
              className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              key={totalItems}
            >
              {totalItems}
            </motion.span>
          )}
        </div>
        <span className="font-bold text-lg hidden md:inline">Cart</span>
        {totalAmount > 0 && (
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-bold">
            {formatCurrency(totalAmount)}
          </span>
        )}
      </motion.button>
    );
  }

  if (step === 'success' && orderSuccess) {
    return (
      <AnimatePresence>
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-2xl" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-2">Order Placed!</h2>
            <p className="text-gray-500 mb-4">Order #{orderSuccess.orderId}</p>
            <p className="text-gray-600 mb-6">We'll start preparing your food right away!</p>
            <motion.button
              onClick={closeCart}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-bold text-lg"
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            >
              Done
            </motion.button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-50 flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="absolute inset-0 bg-black/50" onClick={closeCart} />
        <motion.div className="relative w-full max-w-md bg-white h-full shadow-2xl overflow-hidden" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}>
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-orange-500 to-red-500 text-white">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6" />
                <h2 className="text-xl font-bold">{step === 'cart' ? 'Your Order' : 'Checkout'}</h2>
              </div>
              <motion.button onClick={closeCart} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 bg-white/20 rounded-full">
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {items.length === 0 ? (
              <motion.div className="flex-1 flex flex-col items-center justify-center p-8 text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="text-8xl mb-4">🛒</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Your cart is empty</h3>
                <p className="text-gray-600 mb-6">Add some delicious items to get started!</p>
              </motion.div>
            ) : step === 'cart' ? (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div key={item.id} className="bg-gray-50 rounded-xl p-4" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
                        <div className="flex gap-4">
                          <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80'; }} />
                          <div className="flex-1">
                            <div className="flex justify-between">
                              <h4 className="font-bold text-gray-800">{item.name}</h4>
                              <button onClick={() => removeItem(item.id)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-orange-600 font-bold">{formatCurrency(item.price)}</p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-2 bg-white rounded-full border">
                                <motion.button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-gray-100 rounded-l-full" whileTap={{ scale: 0.9 }}>
                                  <Minus className="w-4 h-4" />
                                </motion.button>
                                <span className="px-3 font-bold">{item.quantity}</span>
                                <motion.button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-gray-100 rounded-r-full" whileTap={{ scale: 0.9 }}>
                                  <Plus className="w-4 h-4" />
                                </motion.button>
                              </div>
                              <span className="font-bold text-gray-800">{formatCurrency(item.price * item.quantity)}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <div className="p-6 border-t bg-gray-50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-bold">{formatCurrency(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-bold">{totalAmount >= 30 ? 'FREE' : formatCurrency(3.99)}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold text-gray-800">Total ({totalItems} items)</span>
                    <span className="text-2xl font-black text-orange-600">{formatCurrency(totalAmount >= 30 ? totalAmount : totalAmount + 3.99)}</span>
                  </div>
                  <button onClick={clearCart} className="w-full text-red-500 font-medium mb-3 hover:bg-red-50 py-2 rounded-lg transition-colors">
                    Clear Cart
                  </button>
                  <motion.button
                    onClick={() => setStep('checkout')}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-bold text-lg"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  >
                    Proceed to Checkout
                  </motion.button>
                </div>
              </>
            ) : (
              <div className="flex-1 overflow-y-auto p-6">
                {error && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-4 text-sm">
                    {error}
                  </motion.div>
                )}
                <div className="space-y-4 mb-6">
                  <h3 className="font-bold text-gray-800">Delivery Details</h3>
                  <input type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500" />
                  <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500" />
                  <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500" />
                  <textarea placeholder="Delivery Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 h-24 resize-none" />
                </div>

                <div className="space-y-4 mb-6">
                  <h3 className="font-bold text-gray-800">Payment Method</h3>
                  <motion.button
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${paymentMethod === 'card' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold">Credit/Debit Card</p>
                      <p className="text-sm text-gray-500">Pay with Visa, Mastercard</p>
                    </div>
                    {paymentMethod === 'card' && <div className="ml-auto w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>}
                  </motion.button>
                  <motion.button
                    onClick={() => setPaymentMethod('cod')}
                    className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${paymentMethod === 'cod' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                      <Banknote className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold">Cash on Delivery</p>
                      <p className="text-sm text-gray-500">Pay when you receive</p>
                    </div>
                    {paymentMethod === 'cod' && <div className="ml-auto w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>}
                  </motion.button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="mb-6 p-4 border-2 border-gray-200 rounded-xl">
                    <CardElement options={cardElementOptions} />
                  </div>
                )}

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-bold">{formatCurrency(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-600">Delivery</span>
                    <span className="font-bold">{totalAmount >= 30 ? 'FREE' : formatCurrency(3.99)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-2xl font-black text-orange-600">{formatCurrency(totalAmount >= 30 ? totalAmount : totalAmount + 3.99)}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep('cart')} className="flex-1 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50">
                    Back
                  </button>
                  <motion.button
                    onClick={handlePlaceOrder}
                    disabled={processing || !isFormValid}
                    className={`flex-1 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 ${processing || !isFormValid ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-orange-500 to-red-500 text-white'}`}
                    whileHover={processing || !isFormValid ? {} : { scale: 1.02 }}
                  >
                    {processing ? <Loader className="w-5 h-5 animate-spin" /> : <CheckCircle className="w-5 h-5" />}
                    {processing ? 'Processing...' : `Place Order`}
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FloatingCart;
