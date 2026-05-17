import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Clock, CheckCircle, Truck, XCircle, ChevronDown, ChevronUp, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services';
import { formatCurrency } from '../utils/formatDate';

const statusFlow = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700', icon: CheckCircle },
  preparing: { label: 'Preparing', color: 'bg-orange-100 text-orange-700', icon: Package },
  out_for_delivery: { label: 'Out for Delivery', color: 'bg-purple-100 text-purple-700', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700', icon: XCircle }
};

const MyOrders = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'user') {
      navigate('/signin');
      return;
    }
    fetchOrders();
  }, [user, authLoading]);

  const fetchOrders = async () => {
    try {
      const res = await orderService.getByEmail(user.email);
      setOrders(res.data.orders || []);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIndex = (status) => statusFlow.indexOf(status);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-black text-gray-900">My Orders</h1>
          <p className="text-gray-500 mt-2">Track your order status in real-time</p>
        </motion.div>

        {orders.length === 0 ? (
          <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-8xl mb-6 opacity-30">📦</div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-6">Start by ordering your favorite food!</p>
            <button onClick={() => navigate('/menu')} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold">
              Browse Menu
            </button>
          </motion.div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            {orders.map((order, idx) => {
              const StatusIcon = statusConfig[order.status]?.icon || Clock;
              const currentIdx = getStatusIndex(order.status);

              return (
                <motion.div
                  key={order._id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">Order #{order.orderId}</h3>
                        <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 ${statusConfig[order.status]?.color || 'bg-gray-100 text-gray-700'}`}>
                          <StatusIcon className="w-4 h-4" />
                          {statusConfig[order.status]?.label || order.status}
                        </span>
                        <button onClick={() => setExpandedId(expandedId === order._id ? null : order._id)} className="p-2 hover:bg-gray-100 rounded-lg">
                          {expandedId === order._id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {order.status !== 'cancelled' ? (
                      <div className="mb-4">
                        <div className="flex items-center">
                          {statusFlow.filter(s => s !== 'cancelled').map((s, i) => {
                            const idx = statusFlow.indexOf(s);
                            const isActive = idx <= currentIdx;
                            const isLast = i === statusFlow.length - 2;
                            return (
                              <div key={s} className="flex items-center flex-1 flex-col">
                                <div className="flex items-center w-full">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isActive ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                                    {idx < currentIdx ? <CheckCircle className="w-4 h-4" /> : <div className="w-2.5 h-2.5 rounded-full bg-current" />}
                                  </div>
                                  {!isLast && <div className={`flex-1 h-1 ${idx < currentIdx ? 'bg-orange-500' : 'bg-gray-200'}`} />}
                                </div>
                                <span className={`text-[10px] mt-1.5 font-medium text-center leading-tight ${isActive ? 'text-orange-600' : 'text-gray-400'}`}>
                                  {statusConfig[s]?.label || s}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="mb-4 px-2 py-3 bg-red-50 rounded-lg flex items-center gap-2">
                        <XCircle className="w-5 h-5 text-red-500" />
                        <span className="text-sm font-bold text-red-600">This order has been cancelled</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</span>
                      <span className="text-lg font-black text-orange-600">{formatCurrency(order.total)}</span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedId === order._id && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-gray-100">
                        <div className="p-6 space-y-4">
                          <div>
                            <h4 className="font-bold text-gray-700 mb-2">Items</h4>
                            {order.items?.map((item, i) => (
                              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                                <div className="flex items-center gap-3">
                                  <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80'; }} />
                                  <span className="font-medium text-gray-800">{item.name} x{item.quantity}</span>
                                </div>
                                <span className="font-bold text-gray-700">{formatCurrency(item.price * item.quantity)}</span>
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-gray-500">Delivery Address</p>
                              <p className="font-medium text-gray-800">{order.customer?.address}</p>
                            </div>
                            <div>
                              <p className="text-gray-500">Payment</p>
                              <p className="font-medium text-gray-800 capitalize">{order.paymentMethod === 'card' ? 'Card' : 'Cash on Delivery'} • {order.paymentStatus}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;