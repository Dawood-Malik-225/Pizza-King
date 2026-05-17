import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Calendar, Users, Clock } from 'lucide-react';
import ReservationForm from '../components/reservations/ReservationForm';
import { TIME_SLOTS, GUEST_COUNTS } from '../utils/constants';
import { createReservation, getAvailableSlots } from '../services/reservationService';

const Reservations = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    specialRequest: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookedSlots, setBookedSlots] = useState([]);

  const fetchAvailableSlots = async (date) => {
    try {
      const data = await getAvailableSlots(date);
      setBookedSlots(data.bookedSlots || []);
    } catch (err) {
      setBookedSlots([]);
    }
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    setFormData({ ...formData, date, time: '' });
    if (date) {
      fetchAvailableSlots(date);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.guests) newErrors.guests = 'Number of guests is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await createReservation(formData);
      setIsSubmitted(true);
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'Failed to create reservation' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-serif font-bold text-gray-800 mb-4">Reserve a Table</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Book your table and let us create an unforgettable dining experience for you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  className="bg-white rounded-2xl shadow-xl p-12 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                  >
                    <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                  </motion.div>
                  <h2 className="text-3xl font-serif font-bold text-gray-800 mb-4">Reservation Confirmed!</h2>
                  <p className="text-gray-600 mb-6">
                    Thank you, {formData.name}! Your reservation has been confirmed.
                    We've sent a confirmation email to {formData.email}.
                  </p>
                  <div className="bg-amber-50 rounded-lg p-6 inline-block">
                    <div className="grid grid-cols-3 gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-amber-600" />
                        <span>{formData.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-amber-600" />
                        <span>{formData.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-amber-600" />
                        <span>{formData.guests} Guests</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <ReservationForm
                  formData={formData}
                  handleChange={handleChange}
                  handleDateChange={handleDateChange}
                  handleSubmit={handleSubmit}
                  errors={errors}
                  isLoading={isLoading}
                  timeSlots={TIME_SLOTS}
                  bookedSlots={bookedSlots}
                  guestCounts={GUEST_COUNTS}
                />
              )}
            </AnimatePresence>
          </div>

          <motion.div
            className="bg-white rounded-2xl shadow-xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-serif font-bold text-gray-800 mb-6">Reservation Info</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Opening Hours</h4>
                <p className="text-gray-600 text-sm">
                  Mon-Thu: 11:00 AM - 10:00 PM<br />
                  Fri-Sat: 10:00 AM - 11:00 PM<br />
                  Sunday: 10:00 AM - 9:00 PM
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Party Size</h4>
                <p className="text-gray-600 text-sm">
                  We accommodate parties of 1-20 guests. For larger parties, 
                  please contact us directly.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Dress Code</h4>
                <p className="text-gray-600 text-sm">
                  Smart casual attire is recommended. We kindly ask that 
                  guests avoid athletic wear.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Cancellations</h4>
                <p className="text-gray-600 text-sm">
                  Please cancel at least 24 hours before your reservation 
                  to avoid any charges.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;