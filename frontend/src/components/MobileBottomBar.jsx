import { BsTelephone, BsWhatsapp, BsCalendarCheck } from 'react-icons/bs';

export default function MobileBottomBar() {
  const handleCall = () => {
    window.location.href = 'tel:+250788295833';
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent('Hello Kigali Clipper Zone, I would like to book an appointment.');
    window.open(`https://wa.me/250788295833?text=${msg}`, '_blank');
  };

  const handleBooking = () => {
    const section = document.querySelector('#booking');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-primary-black/95 backdrop-blur-md border-t border-primary-border">
      <div className="flex items-center justify-around">
        <button
          onClick={handleCall}
          className="flex flex-col items-center gap-0.5 py-2.5 px-4 text-primary-gray hover:text-primary-gold transition-colors"
        >
          <BsTelephone size={18} />
          <span className="text-[10px] font-semibold uppercase tracking-[1px]">Call</span>
        </button>
        <button
          onClick={handleWhatsApp}
          className="flex flex-col items-center gap-0.5 py-2.5 px-4 text-primary-gray hover:text-[#25D366] transition-colors"
        >
          <BsWhatsapp size={18} />
          <span className="text-[10px] font-semibold uppercase tracking-[1px]">WhatsApp</span>
        </button>
        <button
          onClick={handleBooking}
          className="flex flex-col items-center gap-0.5 py-2.5 px-4 text-primary-gray hover:text-primary-gold transition-colors"
        >
          <BsCalendarCheck size={18} />
          <span className="text-[10px] font-semibold uppercase tracking-[1px]">Book</span>
        </button>
      </div>
    </div>
  );
}
