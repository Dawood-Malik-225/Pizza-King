import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingBag, Coffee, Calendar, MessageSquare, LogOut, Plus, Edit2, Trash2, X,
  CheckCircle, XCircle, Clock, TrendingUp, Users, DollarSign, ChevronLeft, ChevronRight,
  CreditCard, Banknote, Search, Filter, Eye, AlertCircle, RefreshCw, Pizza, Beef, Wine, IceCream, Cookie, UtensilsCrossed, Upload
} from 'lucide-react';
import { menuService, orderService, authService, reservationService, contactService } from '../../services';
import { formatCurrency } from '../../utils/formatDate';
import Button from '../../components/common/Button';

const Admin = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ orders: 0, revenue: 0, pending: 0, reservations: 0 });
  const [editingItem, setEditingItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [itemForm, setItemForm] = useState({ name: '', description: '', price: '', category: 'Pizza', image: '', isAvailable: true });
  const [uploading, setUploading] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyContact, setReplyContact] = useState(null);
  const [replyText, setReplyText] = useState('');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'categories', label: 'Categories', icon: Pizza },
    { id: 'menu', label: 'Menu Items', icon: Coffee },
    { id: 'reservations', label: 'Reservations', icon: Calendar },
    { id: 'messages', label: 'Messages', icon: MessageSquare }
  ];

  const categories = ['All', 'Pizza', 'Burgers', 'Fries & Sides', 'Cold Drinks', 'Desserts'];

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
      fetchAllData();
    }
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [ordersRes, menuRes, reservationsRes, contactsRes] = await Promise.all([
        orderService.getAll(),
        menuService.getAll(),
        reservationService.getAll(),
        contactService.getAll()
      ]);
      setOrders(ordersRes.data.orders || []);
      setMenuItems(menuRes.data.items || []);
      setReservations(reservationsRes.data.reservations || []);
      setContacts(contactsRes.data.contacts || []);
      const allOrders = ordersRes.data.orders || [];
      const allMenu = menuRes.data.items || [];
      const allReservations = reservationsRes.data.reservations || [];
      const allContacts = contactsRes.data.contacts || [];
      const pendingOrders = allOrders.filter(o => o.status === 'pending').length;
      const totalRevenue = allOrders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + (o.total || 0), 0);
      const preparingOrders = allOrders.filter(o => o.status === 'preparing').length;
      const deliveredOrders = allOrders.filter(o => o.status === 'delivered').length;
      const cardPayments = allOrders.filter(o => o.paymentMethod === 'card').length;
      const codPayments = allOrders.filter(o => o.paymentMethod === 'cod').length;
      setStats({
        orders: allOrders.length,
        revenue: totalRevenue,
        pending: pendingOrders,
        reservations: allReservations.filter(r => r.status === 'pending').length,
        menuItems: allMenu.length,
        messages: allContacts.filter(c => c.status === 'new').length,
        preparing: preparingOrders,
        delivered: deliveredOrders,
        cardPayments,
        codPayments
      });
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await authService.login({ email, password });
      localStorage.setItem('adminToken', res.data.token);
      localStorage.setItem('adminInfo', JSON.stringify(res.data.user));
      setIsAuthenticated(true);
      fetchAllData();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await orderService.updateStatus(id, status);
      fetchAllData();
    } catch (err) {
      console.error('Failed to update order:', err);
    }
  };

  const updateReservationStatus = async (id, status) => {
    try {
      await reservationService.updateStatus(id, status);
      fetchAllData();
    } catch (err) {
      console.error('Failed to update reservation:', err);
    }
  };

  const updateContactStatus = async (id, status) => {
    try {
      await contactService.updateStatus(id, status);
      fetchAllData();
    } catch (err) {
      console.error('Failed to update contact:', err);
    }
  };

  const seedMenu = async () => {
    try {
      await menuService.seed();
      fetchAllData();
    } catch (err) {
      console.error('Failed to seed menu:', err);
    }
  };

  const openAddModal = () => {
    setEditingItem(null);
    setItemForm({ name: '', description: '', price: '', category: 'Pizza', image: '', isAvailable: true });
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setItemForm({ name: item.name, description: item.description, price: String(item.price), category: item.category, image: item.image || '', isAvailable: item.isAvailable });
    setShowModal(true);
  };

  const handleItemSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { name: itemForm.name, description: itemForm.description, price: parseFloat(itemForm.price), category: itemForm.category, image: itemForm.image || 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80', isAvailable: itemForm.isAvailable };
      if (editingItem) {
        await menuService.update(editingItem._id, data);
      } else {
        await menuService.create(data);
      }
      setShowModal(false);
      setEditingItem(null);
      fetchAllData();
    } catch (err) {
      console.error('Failed to save item:', err);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch('http://localhost:5000/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) setItemForm({ ...itemForm, image: data.url });
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleSendReply = async () => {
    if (!replyContact || !replyText.trim()) return;
    try {
      await contactService.updateStatus(replyContact._id, 'replied');
      await fetch('http://localhost:5000/api/contact/' + replyContact._id + '/reply', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reply: replyText.trim() })
      });
      setShowReplyModal(false);
      setReplyContact(null);
      setReplyText('');
      fetchAllData();
    } catch (err) {
      console.error('Failed to send reply:', err);
    }
  };

  const handleDeleteItem = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await menuService.delete(id);
      fetchAllData();
    } catch (err) {
      console.error('Failed to delete item:', err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700',
      confirmed: 'bg-blue-100 text-blue-700',
      preparing: 'bg-orange-100 text-orange-700',
      out_for_delivery: 'bg-purple-100 text-purple-700',
      delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700',
      paid: 'bg-green-100 text-green-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getCategoryIcon = (cat) => {
    const icons = { Pizza: Pizza, Burgers: Beef, 'Fries & Sides': Cookie, 'Cold Drinks': Wine, Desserts: IceCream };
    return icons[cat] || Coffee;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-red-50 pt-24">
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md border border-gray-100"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Pizza className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-black text-gray-900">Pizza King</h1>
            <p className="text-gray-500 mt-2">Admin Portal</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {error}
              </motion.div>
            )}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors" placeholder="Enter admin email" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors" placeholder="Enter password" required />
            </div>
            <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading}>
              Sign In
            </Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <motion.aside
        className={`fixed left-0 top-0 h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white z-30 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}
        animate={{ width: sidebarOpen ? 256 : 80 }}
      >
        <div className="p-6 flex items-center justify-between border-b border-gray-700">
          {sidebarOpen && <h2 className="text-xl font-black">Admin Panel</h2>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
        <nav className="p-4 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === tab.id ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium">{tab.label}</span>}
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-4 left-0 right-0 p-4">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors">
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>

      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-20">
          <div className="px-8 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black text-gray-900 capitalize">{activeTab}</h1>
              <p className="text-gray-500 text-sm">Manage your restaurant operations</p>
            </div>
            <Button onClick={fetchAllData} variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>
        </header>

        <div className="p-8">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
            </div>
          ) : activeTab === 'dashboard' ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Orders', value: stats.orders, icon: ShoppingBag, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50' },
                  { label: 'Revenue', value: formatCurrency(stats.revenue), icon: DollarSign, color: 'from-green-500 to-green-600', bg: 'bg-green-50' },
                  { label: 'Menu Items', value: stats.menuItems ?? menuItems.length, icon: UtensilsCrossed, color: 'from-orange-500 to-red-500', bg: 'bg-orange-50' },
                  { label: 'Pending Orders', value: stats.pending, icon: Clock, color: 'from-yellow-500 to-yellow-600', bg: 'bg-yellow-50' },
                  { label: 'Preparing', value: stats.preparing ?? 0, icon: Coffee, color: 'from-cyan-500 to-blue-500', bg: 'bg-cyan-50' },
                  { label: 'Delivered', value: stats.delivered ?? 0, icon: CheckCircle, color: 'from-green-500 to-emerald-500', bg: 'bg-green-50' },
                  { label: 'New Messages', value: stats.messages ?? 0, icon: MessageSquare, color: 'from-pink-500 to-rose-500', bg: 'bg-pink-50' },
                  { label: 'Reservations', value: stats.reservations, icon: Users, color: 'from-purple-500 to-purple-600', bg: 'bg-purple-50' }
                ].map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className={`${stat.bg} rounded-2xl p-6`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                        <p className="text-3xl font-black text-gray-900 mt-1">{stat.value}</p>
                      </div>
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                        <stat.icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Orders</h3>
                  <div className="space-y-4">
                    {orders.filter(o => o.status !== 'delivered').slice(0, 5).map((order) => (
                      <div key={order._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div>
                          <p className="font-bold text-gray-900">{order.orderId}</p>
                          <p className="text-sm text-gray-500">{order.customer?.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-orange-600">{formatCurrency(order.total)}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>{order.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <Button onClick={() => { setActiveTab('menu'); seedMenu(); }} variant="outline" size="md">
                      <RefreshCw className="w-4 h-4 mr-2" /> Seed Menu
                    </Button>
                    <Button onClick={() => { setActiveTab('menu'); openAddModal(); }} variant="primary" size="md">
                      <Plus className="w-4 h-4 mr-2" /> Add Item
                    </Button>
                    <Button onClick={() => setActiveTab('orders')} variant="outline" size="md">
                      <ShoppingBag className="w-4 h-4 mr-2" /> View Orders
                    </Button>
                    <Button onClick={() => setActiveTab('categories')} variant="outline" size="md">
                      <Pizza className="w-4 h-4 mr-2" /> Categories
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'orders' ? (
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 border-b flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" placeholder="Search orders..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Order ID</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Customer</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Items</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Total</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Payment</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {orders.filter(o => o.orderId?.toLowerCase().includes(searchQuery.toLowerCase()) || o.customer?.name?.toLowerCase().includes(searchQuery.toLowerCase())).map((order) => (
                      <tr key={order._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold text-gray-900">{order.orderId}</td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-gray-900">{order.customer?.name}</p>
                          <p className="text-sm text-gray-500">{order.customer?.phone}</p>
                        </td>
                        <td className="px-6 py-4">{order.items?.length} items</td>
                        <td className="px-6 py-4 font-bold text-orange-600">{formatCurrency(order.total)}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${order.paymentMethod === 'card' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                            {order.paymentMethod === 'card' ? 'Card' : 'COD'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>{order.status}</span>
                        </td>
                        <td className="px-6 py-4">
                          <select value={order.status} onChange={(e) => updateOrderStatus(order._id, e.target.value)} className="px-3 py-2 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-500">
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="preparing">Preparing</option>
                            <option value="out_for_delivery">Out for Delivery</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : activeTab === 'categories' ? (
            <div className="space-y-8">
              {[
                { name: 'Pizza', icon: Pizza, color: 'from-red-500 to-orange-500', bg: 'bg-red-50' },
                { name: 'Burgers', icon: Beef, color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-50' },
                { name: 'Fries & Sides', icon: Cookie, color: 'from-amber-500 to-yellow-500', bg: 'bg-amber-50' },
                { name: 'Cold Drinks', icon: Wine, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50' },
                { name: 'Desserts', icon: IceCream, color: 'from-pink-500 to-rose-500', bg: 'bg-pink-50' }
              ].map((cat) => {
                const CatIcon = cat.icon;
                const catItems = menuItems.filter(item => item.category === cat.name);
                const fallbackMap = {
                  'Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80',
                  'Burgers': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
                  'Fries & Sides': 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&q=80',
                  'Cold Drinks': 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500&q=80',
                  'Desserts': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80'
                };
                return (
                  <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                    <div className={`bg-gradient-to-r ${cat.color} p-6 text-white relative overflow-hidden`}>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                      <div className="flex items-center gap-3 relative">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                          <CatIcon className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-xl font-black">{cat.name}</h2>
                          <p className="text-white/80 text-sm">{catItems.length} item{catItems.length !== 1 ? 's' : ''}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {catItems.map((item) => (
                          <motion.div key={item._id} whileHover={{ y: -4, scale: 1.02 }} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
                            <div className="h-32 rounded-t-xl overflow-hidden bg-gray-50 relative">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = fallbackMap[cat.name]; }} />
                            </div>
                            <div className="p-3">
                              <div className="flex items-start justify-between">
                                <p className="font-bold text-sm text-gray-900 truncate">{item.name}</p>
                                <div className="flex gap-1 flex-shrink-0">
                                  <button onClick={() => openEditModal(item)} className="p-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200">
                                    <Edit2 className="w-3 h-3" />
                                  </button>
                                  <button onClick={() => handleDeleteItem(item._id, item.name)} className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200">
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-orange-600 font-black text-sm">{formatCurrency(item.price)}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                  {item.isAvailable ? 'In Stock' : 'Out'}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                        {catItems.length === 0 && (
                          <div className="col-span-full text-center py-12 text-gray-400">
                            <CatIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
                            <p className="font-medium">No items in this category</p>
                            <p className="text-sm mt-1">Click "Seed Menu" to add items</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : activeTab === 'menu' ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => setSearchQuery(cat === 'All' ? '' : cat)} className={`px-4 py-2 rounded-full font-medium transition-all ${searchQuery === (cat === 'All' ? '' : cat) ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button onClick={openAddModal} variant="primary" size="md">
                    <Plus className="w-4 h-4 mr-2" /> Add Item
                  </Button>
                  <Button onClick={seedMenu} variant="outline" size="md">
                    <RefreshCw className="w-4 h-4 mr-2" /> Seed Menu
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {menuItems.filter(item => !searchQuery || item.category === searchQuery).map((item) => {
                  const Icon = getCategoryIcon(item.category);
                  return (
                    <motion.div key={item._id} whileHover={{ y: -5 }} className="bg-white rounded-2xl shadow-lg overflow-hidden group">
                      <div className="relative h-48">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80'; }} />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1">
                          <Icon className="w-4 h-4 text-orange-500" />
                          <span className="text-sm font-medium">{item.category}</span>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between">
                          <h3 className="font-bold text-gray-900">{item.name}</h3>
                          <div className="flex gap-1.5 flex-shrink-0">
                            <button onClick={() => openEditModal(item)} className="p-1.5 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 text-xs">
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => handleDeleteItem(item._id, item.name)} className="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 text-xs">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                        <div className="flex items-center justify-between mt-4">
                          <span className="text-xl font-black text-orange-600">{formatCurrency(item.price)}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {item.isAvailable ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ) : activeTab === 'reservations' ? (
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Guest</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Contact</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Date & Time</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Guests</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {reservations.map((res) => (
                      <tr key={res._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{res.name}</td>
                        <td className="px-6 py-4">
                          <p className="text-gray-600">{res.email}</p>
                          <p className="text-sm text-gray-500">{res.phone}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-900">{res.date}</p>
                          <p className="text-sm text-gray-500">{res.time}</p>
                        </td>
                        <td className="px-6 py-4 font-medium">{res.guests}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(res.status)}`}>{res.status}</span>
                        </td>
                        <td className="px-6 py-4">
                          {res.status === 'pending' && (
                            <div className="flex gap-2">
                              <button onClick={() => updateReservationStatus(res._id, 'confirmed')} className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-medium">
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button onClick={() => updateReservationStatus(res._id, 'cancelled')} className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm font-medium">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : activeTab === 'messages' ? (
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Subject</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Message</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Reply</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {contacts.filter(c => c.status !== 'replied').map((contact) => (
                      <tr key={contact._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{contact.name}</td>
                        <td className="px-6 py-4 text-gray-600">{contact.email}</td>
                        <td className="px-6 py-4 text-gray-900">{contact.subject}</td>
                        <td className="px-6 py-4 text-gray-600 max-w-xs truncate">{contact.message}</td>
                        <td className="px-6 py-4 text-gray-500 max-w-xs truncate text-sm italic">
                          {contact.reply ? `"${contact.reply}"` : '-'}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(contact.status)}`}>{contact.status}</span>
                        </td>
                        <td className="px-6 py-4">
                          <button onClick={() => { setReplyContact(contact); setReplyText(contact.reply || ''); setShowReplyModal(true); }} className="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-sm font-medium">
                            Reply
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>

        <AnimatePresence>
          {showModal && (
            <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-black text-gray-900">{editingItem ? 'Edit Item' : 'Add New Item'}</h2>
                  <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleItemSubmit} className="space-y-4">
                  <input type="text" placeholder="Item Name" value={itemForm.name} onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500" required />
                  <textarea placeholder="Description" value={itemForm.description} onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 h-24 resize-none" required />
                  <div className="flex gap-4">
                    <input type="number" step="0.01" placeholder="Price" value={itemForm.price} onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500" required />
                    <select value={itemForm.category} onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500">
                      {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Image</label>
                    <div className="flex gap-3">
                      <input type="text" placeholder="Image URL" value={itemForm.image} onChange={(e) => setItemForm({ ...itemForm, image: e.target.value })} className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500" />
                      <label className={`flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-orange-500 transition-colors ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                        <Upload className="w-5 h-5 text-gray-500" />
                        <span className="text-sm text-gray-600">{uploading ? 'Uploading...' : 'Upload'}</span>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={uploading} />
                      </label>
                    </div>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={itemForm.isAvailable} onChange={(e) => setItemForm({ ...itemForm, isAvailable: e.target.checked })} className="w-5 h-5 accent-orange-500" />
                    <span className="font-medium text-gray-700">Available</span>
                  </label>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50">Cancel</button>
                    <button type="submit" className="flex-1 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold">{editingItem ? 'Update' : 'Add'} Item</button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
          {showReplyModal && replyContact && (
            <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900">Reply to {replyContact.name}</h2>
                    <p className="text-sm text-gray-500 mt-1">Re: {replyContact.subject}</p>
                  </div>
                  <button onClick={() => { setShowReplyModal(false); setReplyContact(null); setReplyText(''); }} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <p className="text-sm font-medium text-gray-700">Original Message:</p>
                  <p className="text-sm text-gray-600 mt-1">{replyContact.message}</p>
                </div>
                <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Type your reply..." className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 h-32 resize-none" />
                <div className="flex gap-3 mt-4">
                  <button onClick={() => { setShowReplyModal(false); setReplyContact(null); setReplyText(''); }} className="flex-1 py-3 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50">Cancel</button>
                  <button onClick={handleSendReply} className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold">Send Reply</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Admin;