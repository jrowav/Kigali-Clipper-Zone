import { useState, useEffect } from 'react';
import { adminSettingsAPI } from '../../services/adminApi';
import { Save, Building2, Phone, MapPin, Clock, Mail, AlertCircle } from 'lucide-react';

export default function AdminSettings() {
  const [settings, setSettings] = useState({});
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await adminSettingsAPI.get();
        setSettings(res.data.data);
        const initial = {};
        Object.entries(res.data.data).forEach(([key, val]) => {
          initial[key] = val.value;
        });
        setForm(initial);
      } catch (err) {
        setMessage({ type: 'error', text: 'Failed to load settings' });
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await adminSettingsAPI.update(form);
      setMessage({ type: 'success', text: res.data.message || 'Settings updated successfully' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to save settings' });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 4000);
    }
  };

  const fieldConfig = [
    { key: 'business_name', label: 'Business Name', icon: Building2, placeholder: 'Kigali Clipper Zone Salon' },
    { key: 'business_phone', label: 'Phone Number', icon: Phone, placeholder: '+250 788 295 833' },
    { key: 'business_whatsapp', label: 'WhatsApp Number', icon: Phone, placeholder: '+250788295833' },
    { key: 'business_email', label: 'Email Address', icon: Mail, placeholder: 'info@example.com' },
    { key: 'business_address', label: 'Address', icon: MapPin, placeholder: 'La Bonne Adresse, KN 2 Roundabout' },
    { key: 'business_hours', label: 'Opening Hours', icon: Clock, placeholder: 'Open Daily · 7:00 AM – 11:00 PM' },
  ];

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

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl text-primary-white font-bold">Settings</h1>
        <p className="text-primary-gray text-sm mt-1">Manage your business information</p>
      </div>

      {message.text && (
        <div
          className={`px-4 py-3 text-sm flex items-center gap-2 ${
            message.type === 'success'
              ? 'bg-green-500/10 border border-green-500 text-green-400'
              : 'bg-red-500/10 border border-red-500 text-red-400'
          }`}
        >
          <AlertCircle size={16} />
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-6 space-y-5">
        {fieldConfig.map(({ key, label, icon: Icon, placeholder }) => (
          <div key={key}>
            <label className="flex items-center gap-2 text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
              <Icon size={14} className="text-primary-gold" />
              {label}
            </label>
            <input
              type="text"
              value={form[key] || ''}
              onChange={(e) => handleChange(key, e.target.value)}
              placeholder={placeholder}
              className="w-full px-4 py-3 bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] text-primary-white focus:outline-none focus:border-primary-gold transition-colors text-sm"
            />
            {settings[key]?.description && (
              <p className="text-[rgb(var(--color-admin-text))] text-xs mt-1">{settings[key].description}</p>
            )}
          </div>
        ))}

        <div className="pt-4 border-t border-[rgb(var(--color-admin-border))]">
          <button
            type="submit"
            disabled={saving}
            className="bg-primary-gold text-[#0D0D0D] px-8 py-3 font-bold uppercase tracking-[2px] text-sm 
                       border border-primary-gold transition-all duration-300 hover:bg-transparent hover:text-primary-gold
                       flex items-center gap-2 disabled:opacity-50"
          >
            {saving ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </>
            ) : (
              <>
                <Save size={16} />
                Save Settings
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
