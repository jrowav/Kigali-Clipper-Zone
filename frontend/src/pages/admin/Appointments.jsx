import { useState, useEffect, useCallback } from 'react';
import { adminAppointmentAPI } from '../../services/adminApi';
import {
  Search, ChevronDown, X, Eye, CheckCircle, XCircle, Trash2, AlertCircle,
} from 'lucide-react';

const STATUS_STYLES = {
  pending: 'text-primary-gold bg-primary-gold/10 border-primary-gold/30',
  confirmed: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  completed: 'text-green-400 bg-green-500/10 border-green-500/30',
  cancelled: 'text-red-400 bg-red-500/10 border-red-500/30',
};

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [services, setServices] = useState([]);
  const [detailModal, setDetailModal] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchAppointments = useCallback(async (page = 1) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const params = { page, limit: 15 };
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      if (serviceFilter) params.service = serviceFilter;
      if (dateFilter) params.dateFrom = dateFilter;
      const res = await adminAppointmentAPI.getAll(params);
      setAppointments(res.data.data);
      setPagination(res.data.pagination);
      if (res.data.filters?.services) setServices(res.data.filters.services);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, serviceFilter, dateFilter]);

  useEffect(() => { fetchAppointments(); }, [fetchAppointments]);

  const handleStatusChange = async (id, newStatus) => {
    setErrorMessage('');
    try {
      await adminAppointmentAPI.updateStatus(id, newStatus);
      fetchAppointments(pagination.page);
      if (detailModal) setDetailModal((prev) => ({ ...prev, status: newStatus }));
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this appointment?')) return;
    setErrorMessage('');
    try {
      await adminAppointmentAPI.delete(id);
      setDetailModal(null);
      fetchAppointments(pagination.page);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to delete appointment');
    }
  };

  const openDetail = async (id) => {
    setDetailLoading(true);
    setErrorMessage('');
    try {
      const res = await adminAppointmentAPI.getById(id);
      setDetailModal(res.data.data);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to fetch appointment details');
    } finally {
      setDetailLoading(false);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setServiceFilter('');
    setDateFilter('');
  };

  const hasFilters = search || statusFilter || serviceFilter || dateFilter;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-primary-white font-bold">Appointments</h1>
          <p className="text-primary-gray text-sm mt-1">{pagination.total} total bookings</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-4 space-y-3">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-admin-text))]" />
            <input
              type="text"
              placeholder="Search by name, phone, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] text-primary-white text-sm focus:outline-none focus:border-primary-gold placeholder:text-[#555]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2.5 bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] text-primary-white text-sm focus:outline-none focus:border-primary-gold min-w-[130px]"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="px-3 py-2.5 bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] text-primary-white text-sm focus:outline-none focus:border-primary-gold min-w-[150px]"
          >
            <option value="">All Services</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3 py-2.5 bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] text-primary-white text-sm focus:outline-none focus:border-primary-gold"
          />

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="px-3 py-2.5 text-sm text-primary-gray hover:text-primary-white border border-[rgb(var(--color-admin-border))] hover:border-primary-gold transition-colors flex items-center gap-1"
            >
              <X size={14} /> Clear
            </button>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 text-sm">
          <AlertCircle size={16} />
          {errorMessage}
        </div>
      )}

      {/* Table */}
      <div className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[rgb(var(--color-admin-border))] text-xs uppercase tracking-[1px] text-[rgb(var(--color-admin-text))]">
              <th className="p-4 font-semibold">ID</th>
              <th className="p-4 font-semibold">Customer</th>
              <th className="p-4 font-semibold">Phone</th>
              <th className="p-4 font-semibold">Service</th>
              <th className="p-4 font-semibold">Barber</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 font-semibold">Time</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Created</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="10" className="p-8 text-center">
                  <svg className="animate-spin h-6 w-6 text-primary-gold mx-auto" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </td>
              </tr>
            ) : appointments.length === 0 ? (
              <tr>
                <td colSpan="10" className="p-8 text-center text-[rgb(var(--color-admin-text))] text-sm">No appointments found</td>
              </tr>
            ) : (
              appointments.map((apt) => (
                <tr key={apt.id} className="border-b border-[rgb(var(--color-admin-border))]/50 hover:bg-[rgb(var(--color-admin-bg))]/50 transition-colors">
                  <td className="p-4 text-sm text-[rgb(var(--color-admin-text))] font-mono">#{apt.id}</td>
                  <td className="p-4 text-sm text-primary-white font-medium">{apt.full_name}</td>
                  <td className="p-4 text-sm text-primary-gray">{apt.phone_number}</td>
                  <td className="p-4 text-sm text-primary-gray">{apt.service}</td>
                  <td className="p-4 text-sm text-primary-gray">{apt.preferred_barber || '-'}</td>
                  <td className="p-4 text-sm text-primary-gray">
                    {new Date(apt.appointment_date).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-sm text-primary-gray">{apt.appointment_time?.slice(0, 5)}</td>
                  <td className="p-4">
                    <span
                      className={`text-xs font-semibold uppercase px-2 py-1 border ${STATUS_STYLES[apt.status] || 'text-[rgb(var(--color-admin-text))] bg-transparent border-[rgb(var(--color-admin-border))]'}`}
                    >
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-[rgb(var(--color-admin-text))]">
                    {new Date(apt.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openDetail(apt.id)}
                        className="p-1.5 text-[rgb(var(--color-admin-text))] hover:text-primary-white transition-colors"
                        title="View Details"
                      >
                        <Eye size={15} />
                      </button>
                      {apt.status === 'pending' && (
                        <button
                          onClick={() => handleStatusChange(apt.id, 'confirmed')}
                          className="p-1.5 text-[rgb(var(--color-admin-text))] hover:text-blue-400 transition-colors"
                          title="Confirm"
                        >
                          <CheckCircle size={15} />
                        </button>
                      )}
                      {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                        <>
                          <button
                            onClick={() => handleStatusChange(apt.id, 'completed')}
                            className="p-1.5 text-[rgb(var(--color-admin-text))] hover:text-green-400 transition-colors"
                            title="Complete"
                          >
                            <CheckCircle size={15} />
                          </button>
                          <button
                            onClick={() => handleStatusChange(apt.id, 'cancelled')}
                            className="p-1.5 text-[rgb(var(--color-admin-text))] hover:text-red-400 transition-colors"
                            title="Cancel"
                          >
                            <XCircle size={15} />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleDelete(apt.id)}
                        className="p-1.5 text-[rgb(var(--color-admin-text))] hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-primary-gray">
          <p>Page {pagination.page} of {pagination.totalPages}</p>
          <div className="flex gap-2">
            <button
              onClick={() => fetchAppointments(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="px-3 py-1.5 bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] text-primary-white disabled:opacity-30 disabled:cursor-not-allowed hover:border-primary-gold transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => fetchAppointments(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              className="px-3 py-1.5 bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] text-primary-white disabled:opacity-30 disabled:cursor-not-allowed hover:border-primary-gold transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setDetailModal(null)}>
          <div className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] w-full max-w-lg max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-[rgb(var(--color-admin-border))]">
              <h3 className="font-display text-primary-white text-lg">Appointment #{detailModal.id}</h3>
              <button onClick={() => setDetailModal(null)} className="text-[rgb(var(--color-admin-text))] hover:text-primary-white">
                <X size={20} />
              </button>
            </div>

            {detailLoading ? (
              <div className="p-8 text-center">
                <svg className="animate-spin h-6 w-6 text-primary-gold mx-auto" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>
            ) : (
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Customer</p>
                    <p className="text-primary-white">{detailModal.full_name}</p>
                  </div>
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Phone</p>
                    <p className="text-primary-white">{detailModal.phone_number}</p>
                  </div>
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Email</p>
                    <p className="text-primary-white">{detailModal.email || '-'}</p>
                  </div>
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Status</p>
                    <span className={`text-xs font-semibold uppercase px-2 py-1 border ${STATUS_STYLES[detailModal.status] || ''}`}>
                      {detailModal.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Service</p>
                    <p className="text-primary-white">{detailModal.service}</p>
                  </div>
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Barber</p>
                    <p className="text-primary-white">{detailModal.preferred_barber || 'Any'}</p>
                  </div>
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Date</p>
                    <p className="text-primary-white">
                      {new Date(detailModal.appointment_date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Time</p>
                    <p className="text-primary-white">{detailModal.appointment_time?.slice(0, 5)}</p>
                  </div>
                </div>

                {detailModal.notes && (
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Notes</p>
                    <p className="text-primary-gray text-sm bg-[rgb(var(--color-admin-bg))] p-3 border border-[rgb(var(--color-admin-border))]">{detailModal.notes}</p>
                  </div>
                )}

                <div>
                  <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-1">Booked On</p>
                  <p className="text-primary-gray text-sm">
                    {new Date(detailModal.created_at).toLocaleString()}
                  </p>
                </div>

                {/* Booking History */}
                {detailModal.bookingHistory && detailModal.bookingHistory.length > 0 && (
                  <div>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px] mb-2">Booking History</p>
                    <div className="space-y-1">
                      {detailModal.bookingHistory.map((h) => (
                        <div key={h.id} className="flex items-center justify-between text-xs text-primary-gray bg-[rgb(var(--color-admin-bg))] p-2 border border-[rgb(var(--color-admin-border))]">
                          <span>#{h.id}</span>
                          <span className={h.status === 'cancelled' ? 'text-red-400' : h.status === 'completed' ? 'text-green-400' : 'text-primary-gold'}>
                            {h.status}
                          </span>
                          <span>{new Date(h.created_at).toLocaleDateString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions in modal */}
                <div className="flex gap-2 pt-4 border-t border-[rgb(var(--color-admin-border))]">
                  {detailModal.status === 'pending' && (
                    <button onClick={() => handleStatusChange(detailModal.id, 'confirmed')}
                      className="px-4 py-2 text-xs font-bold uppercase tracking-[1px] bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20 transition-colors">
                      Confirm
                    </button>
                  )}
                  {detailModal.status !== 'completed' && detailModal.status !== 'cancelled' && (
                    <>
                      <button onClick={() => handleStatusChange(detailModal.id, 'completed')}
                        className="px-4 py-2 text-xs font-bold uppercase tracking-[1px] bg-green-500/10 text-green-400 border border-green-500/30 hover:bg-green-500/20 transition-colors">
                        Complete
                      </button>
                      <button onClick={() => handleStatusChange(detailModal.id, 'cancelled')}
                        className="px-4 py-2 text-xs font-bold uppercase tracking-[1px] bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 transition-colors">
                        Cancel
                      </button>
                    </>
                  )}
                  <button onClick={() => handleDelete(detailModal.id)}
                    className="px-4 py-2 text-xs font-bold uppercase tracking-[1px] text-red-400 hover:bg-red-500/10 transition-colors ml-auto">
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
