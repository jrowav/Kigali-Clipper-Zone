import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { appointmentAPI, servicesAPI, barbersAPI } from '../services/api';
import { useEffect } from 'react';
import { BsCheckCircle, BsX, BsCalendar, BsClock } from 'react-icons/bs';

const initialFormState = {
  full_name: '',
  phone_number: '',
  email: '',
  service: '',
  preferred_barber: '',
  appointment_date: '',
  appointment_time: '',
  notes: '',
};

export default function Booking() {
  const [form, setForm] = useState(initialFormState);
  const [services, setServices] = useState([]);
  const [barbers, setBarbers] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const [servicesLoading, setServicesLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, barbersRes] = await Promise.all([
          servicesAPI.getAll(),
          barbersAPI.getAll(),
        ]);
        setServices(servicesRes.data.data);
        setBarbers(barbersRes.data.data);
      } catch (err) {
        console.error('Failed to load data');
      } finally {
        setServicesLoading(false);
      }
    };
    fetchData();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!form.full_name.trim()) newErrors.full_name = 'Full name is required';
    if (!form.phone_number.trim()) newErrors.phone_number = 'Phone number is required';
    if (!form.service) newErrors.service = 'Please select a service';
    if (!form.appointment_date) newErrors.appointment_date = 'Please select a date';
    if (!form.appointment_time) newErrors.appointment_time = 'Please select a time';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await appointmentAPI.create(form);
      if (res.data.success) {
        setBookingData(res.data.data);
        setSubmitted(true);
        setForm(initialFormState);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to book appointment. Please try again.';
      setErrors({ submit: msg });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setBookingData(null);
    setErrors({});
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="section-padding bg-primary-dark">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="section-subtitle">BOOK YOUR APPOINTMENT</p>
          <h2 className="section-title">
            SECURE YOUR <span className="text-primary-gold">CHAIR</span>
          </h2>
          <p className="text-primary-gray mt-3 max-w-xl mx-auto">
            Fill in the form below and we'll confirm your booking.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {submitted && bookingData ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-primary-black border border-primary-gold p-8 md:p-12 text-center"
              >
                <div className="text-primary-gold text-5xl mb-4 flex justify-center">
                  <BsCheckCircle />
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-primary-white mb-4">
                  Booking Confirmed!
                </h3>
                <p className="text-primary-gray mb-6">
                  Thank you, <span className="text-primary-gold font-semibold">{bookingData.full_name}</span>! 
                  Your {bookingData.service} appointment has been booked successfully.
                </p>
                <div className="inline-flex flex-col items-center gap-3 bg-primary-dark border border-primary-border p-6 mb-6 w-full max-w-sm mx-auto">
                  <div className="flex items-center gap-2 text-primary-gray">
                    <BsCalendar />
                    <span>{new Date(bookingData.appointment_date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary-gray">
                    <BsClock />
                    <span>{bookingData.appointment_time}</span>
                  </div>
                </div>
                <p className="text-primary-gray text-sm mb-6">
                  We'll send a confirmation to {bookingData.phone_number}. See you at the chair!
                </p>
                <button onClick={resetForm} className="gold-btn">
                  Book Another Appointment
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="bg-primary-black border border-primary-border p-6 md:p-10"
              >
                {errors.submit && (
                  <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 mb-6 text-sm">
                    {errors.submit}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label htmlFor="full_name" className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="full_name"
                      name="full_name"
                      value={form.full_name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 bg-primary-dark border ${
                        errors.full_name ? 'border-red-500' : 'border-primary-border'
                      } text-primary-white placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold transition-colors text-sm`}
                    />
                    {errors.full_name && <p className="text-red-400 text-xs mt-1">{errors.full_name}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone_number" className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone_number"
                      name="phone_number"
                      value={form.phone_number}
                      onChange={handleChange}
                      placeholder="+250 788 295 833"
                      className={`w-full px-4 py-3 bg-primary-dark border ${
                        errors.phone_number ? 'border-red-500' : 'border-primary-border'
                      } text-primary-white placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold transition-colors text-sm`}
                    />
                    {errors.phone_number && <p className="text-red-400 text-xs mt-1">{errors.phone_number}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={`w-full px-4 py-3 bg-primary-dark border ${
                        errors.email ? 'border-red-500' : 'border-primary-border'
                      } text-primary-white placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold transition-colors text-sm`}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
                      Service *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-primary-dark border ${
                        errors.service ? 'border-red-500' : 'border-primary-border'
                      } text-primary-white focus:outline-none focus:border-primary-gold transition-colors text-sm`}
                    >
                      <option value="">Select a service</option>
                      {servicesLoading ? (
                        <option disabled>Loading...</option>
                      ) : (
                        services.map((s) => (
                          <option key={s.id} value={s.service_name}>
                            {s.service_name} - {Number(s.price).toLocaleString()} RWF
                          </option>
                        ))
                      )}
                    </select>
                    {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
                  </div>

                  <div>
                    <label htmlFor="preferred_barber" className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
                      Preferred Barber
                    </label>
                    <select
                      id="preferred_barber"
                      name="preferred_barber"
                      value={form.preferred_barber}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-dark border border-primary-border text-primary-white focus:outline-none focus:border-primary-gold transition-colors text-sm"
                    >
                      <option value="">Any barber</option>
                      {barbers.map((b) => (
                        <option key={b.id} value={b.barber_name}>{b.barber_name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="appointment_date" className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      id="appointment_date"
                      name="appointment_date"
                      value={form.appointment_date}
                      onChange={handleChange}
                      min={today}
                      className={`w-full px-4 py-3 bg-primary-dark border ${
                        errors.appointment_date ? 'border-red-500' : 'border-primary-border'
                      } text-primary-white focus:outline-none focus:border-primary-gold transition-colors text-sm`}
                    />
                    {errors.appointment_date && <p className="text-red-400 text-xs mt-1">{errors.appointment_date}</p>}
                  </div>

                  <div>
                    <label htmlFor="appointment_time" className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
                      Time *
                    </label>
                    <input
                      type="time"
                      id="appointment_time"
                      name="appointment_time"
                      value={form.appointment_time}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-primary-dark border ${
                        errors.appointment_time ? 'border-red-500' : 'border-primary-border'
                      } text-primary-white focus:outline-none focus:border-primary-gold transition-colors text-sm`}
                    />
                    {errors.appointment_time && <p className="text-red-400 text-xs mt-1">{errors.appointment_time}</p>}
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="notes" className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows="3"
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Any special requests or notes..."
                      className="w-full px-4 py-3 bg-primary-dark border border-primary-border text-primary-white placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold transition-colors text-sm resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="gold-btn w-full mt-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
