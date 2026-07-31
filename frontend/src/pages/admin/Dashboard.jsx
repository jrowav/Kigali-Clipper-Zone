import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { adminDashboardAPI } from '../../services/adminApi';
import {
  CalendarCheck, Clock, CheckCircle, XCircle, Users, DollarSign, TrendingUp, FileText,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line,
} from 'recharts';

const statusColors = {
  pending: '#D4A843',
  confirmed: '#3B82F6',
  completed: '#22C55E',
  cancelled: '#EF4444',
};

const PIE_COLORS = ['#D4A843', '#3B82F6', '#22C55E', '#EF4444'];

function StatCard({ icon: Icon, label, value, color, subtitle }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-5 border-l-gold">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs uppercase tracking-[2px] text-primary-gray font-semibold">{label}</span>
        <div className={`p-2 rounded ${color}`}>
          <Icon size={18} className="text-primary-white" />
        </div>
      </div>
      <p className="font-display text-3xl text-primary-white font-bold">{value}</p>
      {subtitle && <p className="text-xs text-[rgb(var(--color-admin-text))] mt-1">{subtitle}</p>}
    </motion.div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [dailyReport, setDailyReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, reportRes] = await Promise.all([
          adminDashboardAPI.getStats(),
          adminDashboardAPI.getDailyReport(),
        ]);
        setStats(statsRes.data.data);
        setDailyReport(reportRes.data.data);
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <svg className="animate-spin h-8 w-8 text-primary-gold" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 text-sm rounded">
        {error}
      </div>
    );
  }

  if (!stats) return null;

  const { totals, today, recentAppointments, bookingsOverTime, statusDistribution, revenue, todayRevenue } = stats;

  // Format currency
  const fmtRWF = (val) =>
    new Intl.NumberFormat('en-US', { style: 'decimal', maximumFractionDigits: 0 }).format(val || 0) + ' RWF';

  const formattedRevenue = fmtRWF(revenue);
  const formattedTodayRevenue = fmtRWF(todayRevenue);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants}>
        <h1 className="font-display text-2xl text-primary-white font-bold">Dashboard</h1>
        <p className="text-primary-gray text-sm mt-1">Overview of your barbershop business</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard icon={CalendarCheck} label="Total" value={totals.total} color="bg-primary-gold/20" />
        <StatCard icon={Clock} label="Pending" value={totals.pending} color="bg-blue-500/20" />
        <StatCard icon={CheckCircle} label="Confirmed" value={totals.confirmed} color="bg-blue-500/20" />
        <StatCard icon={CheckCircle} label="Completed" value={totals.completed} color="bg-green-500/20" />
        <StatCard icon={XCircle} label="Cancelled" value={totals.cancelled} color="bg-red-500/20" />
        <StatCard icon={TrendingUp} label="Today" value={today} color="bg-primary-gold/20" />
      </motion.div>

      {/* Revenue & Analytics */}
      <motion.div variants={itemVariants} className="grid lg:grid-cols-2 gap-4">
        <motion.div whileHover={{ scale: 1.01 }} className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-6 glow-gold">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign size={20} className="text-primary-gold" />
            <h3 className="font-display text-primary-white text-lg">Total Revenue</h3>
          </div>
          <p className="text-4xl font-display text-primary-gold font-bold">{formattedRevenue}</p>
          <p className="text-xs text-[rgb(var(--color-admin-text))] mt-1">From all confirmed & completed bookings</p>
          <div className="mt-3 pt-3 border-t border-[rgb(var(--color-admin-border))]">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[rgb(var(--color-admin-text))]">Today's Revenue</span>
              <span className="text-xl font-display text-primary-white font-bold">{formattedTodayRevenue}</span>
            </div>
          </div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.01 }} className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-6">
          <h3 className="font-display text-primary-white text-lg mb-3">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={statusDistribution}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={entry.status} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: 'rgb(var(--color-admin-card))', border: '1px solid rgb(var(--color-admin-border))', borderRadius: 0 }}
                itemStyle={{ color: 'rgb(var(--color-primary-gray))' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {statusDistribution.map((entry, i) => (
              <div key={entry.status} className="flex items-center gap-1.5 text-xs text-primary-gray">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                {entry.status} ({entry.count})
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Bookings Over Time Chart */}
      {bookingsOverTime && bookingsOverTime.length > 0 && (
        <motion.div variants={itemVariants} className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-6">
          <h3 className="font-display text-primary-white text-lg mb-4">Bookings (Last 30 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={bookingsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
              <XAxis dataKey="date" tick={{ fill: '#888', fontSize: 11 }} tickFormatter={(val) => val?.slice(5)} />
              <YAxis tick={{ fill: '#888', fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: 'rgb(var(--color-admin-card))', border: '1px solid rgb(var(--color-admin-border))', borderRadius: 0 }}
                itemStyle={{ color: 'rgb(var(--color-primary-gray))' }}
              />
              <Bar dataKey="count" fill="rgb(var(--color-primary-gold))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Daily Report */}
      {dailyReport && (
        <motion.div variants={itemVariants} className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-6 print-area">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText className="text-primary-gold" size={20} />
              <h3 className="font-display text-primary-white text-lg">Daily Report</h3>
              <span className="text-xs text-[rgb(var(--color-admin-text))] ml-2">
                {new Date(dailyReport.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
            <button
              onClick={() => window.print()}
              className="no-print text-xs flex items-center gap-1.5 px-3 py-2 bg-primary-gold text-primary-black font-semibold uppercase tracking-[1px] hover:bg-primary-gold-light transition-colors"
            >
              Print Report
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
            <div className="bg-[rgb(var(--color-admin-table))] border border-[rgb(var(--color-admin-border))] p-3 text-center">
              <p className="text-xs text-[rgb(var(--color-admin-text))] uppercase tracking-[1px]">Total</p>
              <p className="text-xl font-display text-primary-white font-bold">{dailyReport.counts.total}</p>
            </div>
            <div className="bg-[rgb(var(--color-admin-table))] border border-[rgb(var(--color-admin-border))] p-3 text-center">
              <p className="text-xs text-[rgb(var(--color-admin-text))] uppercase tracking-[1px]">Pending</p>
              <p className="text-xl font-display text-primary-gold font-bold">{dailyReport.counts.pending}</p>
            </div>
            <div className="bg-[rgb(var(--color-admin-table))] border border-[rgb(var(--color-admin-border))] p-3 text-center">
              <p className="text-xs text-[rgb(var(--color-admin-text))] uppercase tracking-[1px]">Confirmed</p>
              <p className="text-xl font-display text-blue-400 font-bold">{dailyReport.counts.confirmed}</p>
            </div>
            <div className="bg-[rgb(var(--color-admin-table))] border border-[rgb(var(--color-admin-border))] p-3 text-center">
              <p className="text-xs text-[rgb(var(--color-admin-text))] uppercase tracking-[1px]">Completed</p>
              <p className="text-xl font-display text-green-400 font-bold">{dailyReport.counts.completed}</p>
            </div>
            <div className="bg-[rgb(var(--color-admin-table))] border border-[rgb(var(--color-admin-border))] p-3 text-center">
              <p className="text-xs text-[rgb(var(--color-admin-text))] uppercase tracking-[1px]">Revenue</p>
              <p className="text-xl font-display text-primary-gold font-bold">
                {fmtRWF(dailyReport.revenue)}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[rgb(var(--color-admin-border))] text-xs uppercase tracking-[1px] text-[rgb(var(--color-admin-text))]">
                  <th className="pb-3 font-semibold">Time</th>
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Phone</th>
                  <th className="pb-3 font-semibold">Service</th>
                  <th className="pb-3 font-semibold">Barber</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {dailyReport.appointments.map((apt) => (
                  <tr key={apt.id} className="border-b border-[rgb(var(--color-admin-border))]/50">
                    <td className="py-3 text-sm text-primary-white font-medium">{apt.appointment_time?.slice(0, 5)}</td>
                    <td className="py-3 text-sm text-primary-white">{apt.full_name}</td>
                    <td className="py-3 text-sm text-primary-gray">{apt.phone_number}</td>
                    <td className="py-3 text-sm text-primary-gray">{apt.service}</td>
                    <td className="py-3 text-sm text-primary-gray">{apt.preferred_barber || '—'}</td>
                    <td className="py-3">
                      <span className={`text-xs font-semibold uppercase px-2 py-1 ${
                        apt.status === 'pending' ? 'text-primary-gold bg-primary-gold/10' :
                        apt.status === 'confirmed' ? 'text-blue-400 bg-blue-500/10' :
                        apt.status === 'completed' ? 'text-green-400 bg-green-500/10' :
                        'text-red-400 bg-red-500/10'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {dailyReport.appointments.length === 0 && (
                  <tr><td colSpan="6" className="py-6 text-center text-[rgb(var(--color-admin-text))] text-sm">No appointments today</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Recent Appointments */}
      <motion.div variants={itemVariants} className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-6">
        <h3 className="font-display text-primary-white text-lg mb-4">Recent Appointments</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[rgb(var(--color-admin-border))] text-xs uppercase tracking-[1px] text-[rgb(var(--color-admin-text))]">
                <th className="pb-3 font-semibold">Customer</th>
                <th className="pb-3 font-semibold">Service</th>
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold">Time</th>
                <th className="pb-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map((apt) => (
                <tr key={apt.id} className="border-b border-[rgb(var(--color-admin-border))]/50">
                  <td className="py-3 text-sm text-primary-white">{apt.full_name}</td>
                  <td className="py-3 text-sm text-primary-gray">{apt.service}</td>
                  <td className="py-3 text-sm text-primary-gray">
                    {new Date(apt.appointment_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 text-sm text-primary-gray">{apt.appointment_time?.slice(0, 5)}</td>
                  <td className="py-3">
                    <span
                      className={`text-xs font-semibold uppercase px-2 py-1 ${
                        apt.status === 'pending' ? 'text-primary-gold bg-primary-gold/10' :
                        apt.status === 'confirmed' ? 'text-blue-400 bg-blue-500/10' :
                        apt.status === 'completed' ? 'text-green-400 bg-green-500/10' :
                        'text-red-400 bg-red-500/10'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recentAppointments.length === 0 && (
                <tr><td colSpan="5" className="py-6 text-center text-[rgb(var(--color-admin-text))] text-sm">No recent appointments</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
