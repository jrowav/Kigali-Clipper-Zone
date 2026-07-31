import { useState, useEffect, useCallback } from 'react';
import { adminCustomerAPI, adminAppointmentAPI } from '../../services/adminApi';
import { Search, X, Phone, Mail, Calendar, CheckCircle, XCircle, Trash2, AlertCircle } from 'lucide-react';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerDetail, setCustomerDetail] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchCustomers = useCallback(async (page = 1) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const params = { page, limit: 20 };
      if (search) params.search = search;
      const res = await adminCustomerAPI.getAll(params);
      setCustomers(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to load customers');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => { fetchCustomers(); }, [fetchCustomers]);

  const viewCustomer = async (phone) => {
    setErrorMessage('');
    try {
      const res = await adminCustomerAPI.getByPhone(phone);
      setCustomerDetail(res.data.data);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to fetch customer details');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setErrorMessage('');
    try {
      await adminAppointmentAPI.updateStatus(id, newStatus);
      if (selectedCustomer) viewCustomer(selectedCustomer.phone_number);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this appointment?')) return;
    setErrorMessage('');
    try {
      await adminAppointmentAPI.delete(id);
      if (selectedCustomer) viewCustomer(selectedCustomer.phone_number);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to delete appointment');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-primary-white font-bold">Customers</h1>
        <p className="text-primary-gray text-sm mt-1">{pagination.total} customers found</p>
      </div>

      {/* Search */}
      <div className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-4">
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-admin-text))]" />
          <input
            type="text"
            placeholder="Search by name, phone, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] text-primary-white text-sm focus:outline-none focus:border-primary-gold placeholder:text-[#555]"
          />
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 text-sm">
          <AlertCircle size={16} />
          {errorMessage}
        </div>
      )}

      {/* Customer list */}
      <div className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))]">
        {loading ? (
          <div className="p-8 text-center">
            <svg className="animate-spin h-6 w-6 text-primary-gold mx-auto" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
        ) : customers.length === 0 ? (
          <div className="p-8 text-center text-[rgb(var(--color-admin-text))] text-sm">No customers found</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
            {customers.map((c) => (
              <div
                key={c.phone_number}
                onClick={() => { setSelectedCustomer(c); viewCustomer(c.phone_number); }}
                className="bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] p-4 cursor-pointer hover:border-primary-gold/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary-gold/20 rounded-full flex items-center justify-center">
                    <span className="text-primary-gold font-bold text-sm">
                      {c.full_name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-primary-white text-sm font-medium">{c.full_name}</p>
                    <p className="text-[rgb(var(--color-admin-text))] text-xs">{c.phone_number}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-[rgb(var(--color-admin-text))]">
                  <span>{c.total_appointments} booking(s)</span>
                  <span>Last: {new Date(c.last_appointment).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-primary-gray">
          <p>Page {pagination.page} of {pagination.totalPages}</p>
          <div className="flex gap-2">
            <button
              onClick={() => fetchCustomers(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="px-3 py-1.5 bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] text-primary-white disabled:opacity-30 disabled:cursor-not-allowed hover:border-primary-gold transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => fetchCustomers(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              className="px-3 py-1.5 bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] text-primary-white disabled:opacity-30 disabled:cursor-not-allowed hover:border-primary-gold transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Customer Detail Modal */}
      {customerDetail && selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => { setCustomerDetail(null); setSelectedCustomer(null); }}>
          <div className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] w-full max-w-2xl max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-[rgb(var(--color-admin-border))]">
              <h3 className="font-display text-primary-white text-lg">Customer Details</h3>
              <button onClick={() => { setCustomerDetail(null); setSelectedCustomer(null); }} className="text-[rgb(var(--color-admin-text))] hover:text-primary-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-primary-gold/20 rounded-full flex items-center justify-center">
                  <span className="text-primary-gold font-bold text-xl">
                    {customerDetail.full_name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h4 className="text-primary-white text-lg font-medium">{customerDetail.full_name}</h4>
                  <div className="flex items-center gap-3 text-sm text-primary-gray mt-1">
                    <span className="flex items-center gap-1"><Phone size={14} /> {customerDetail.phone_number}</span>
                    {customerDetail.email && (
                      <span className="flex items-center gap-1"><Mail size={14} /> {customerDetail.email}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mb-6 text-sm">
                <div className="bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] p-3 flex-1 text-center">
                  <p className="text-primary-gold font-display text-xl font-bold">{customerDetail.total_appointments}</p>
                  <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px]">Total Bookings</p>
                </div>
                <div className="bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] p-3 flex-1 text-center">
                  <p className="text-primary-white font-display text-xl font-bold">
                    {new Date(customerDetail.last_appointment).toLocaleDateString()}
                  </p>
                  <p className="text-[rgb(var(--color-admin-text))] text-xs uppercase tracking-[1px]">Last Visit</p>
                </div>
              </div>

              <h5 className="font-display text-primary-white text-base mb-3">Booking History</h5>
              <div className="space-y-2">
                {customerDetail.appointments.map((apt) => (
                  <div key={apt.id} className="bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] p-3 flex items-center justify-between text-sm">
                    <div>
                      <p className="text-primary-white">{apt.service}</p>
                      <p className="text-[rgb(var(--color-admin-text))] text-xs">
                        {new Date(apt.appointment_date).toLocaleDateString()} at {apt.appointment_time?.slice(0, 5)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold uppercase px-2 py-0.5 border ${
                        apt.status === 'pending' ? 'text-primary-gold border-primary-gold/30 bg-primary-gold/10' :
                        apt.status === 'confirmed' ? 'text-blue-400 border-blue-500/30 bg-blue-500/10' :
                        apt.status === 'completed' ? 'text-green-400 border-green-500/30 bg-green-500/10' :
                        'text-red-400 border-red-500/30 bg-red-500/10'
                      }`}>
                        {apt.status}
                      </span>
                      {apt.status === 'pending' && (
                        <button onClick={() => handleStatusChange(apt.id, 'confirmed')}
                          className="p-1 text-blue-400 hover:bg-blue-500/10 rounded transition-colors" title="Confirm">
                          <CheckCircle size={14} />
                        </button>
                      )}
                      {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                        <>
                          <button onClick={() => handleStatusChange(apt.id, 'completed')}
                            className="p-1 text-green-400 hover:bg-green-500/10 rounded transition-colors" title="Complete">
                            <CheckCircle size={14} />
                          </button>
                          <button onClick={() => handleStatusChange(apt.id, 'cancelled')}
                            className="p-1 text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Cancel">
                            <XCircle size={14} />
                          </button>
                        </>
                      )}
                      <button onClick={() => handleDelete(apt.id)}
                        className="p-1 text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
