import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { useProperty } from '../../context/PropertyContext';
import { useAuth } from '../../context/AuthContext';

export const ContactOwnerCard = ({ property }) => {
  const { sendInquiry } = useProperty();
  const { user } = useAuth();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    message: `Hi, I am interested in ${property.title}. Please share further details or arrange a site visit.`,
    preferredDate: '',
  });

  const handleSubmitEnquiry = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in your contact information.");
      return;
    }

    sendInquiry({
      propertyId: property.id,
      propertyTitle: property.title,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    });

    setIsModalOpen(false);
  };

  const owner = property.owner || {
    name: "Rajesh Sharma",
    type: "Verified Owner",
    phone: "+91 98450 12890",
    email: "rajesh.sharma@backstreetproperties.in",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 4.9,
    responseRate: "Under 15 mins",
  };

  return (
    <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-7 border border-slate-200/80 dark:border-navy-800 shadow-soft sticky top-24">
      {/* Owner Header */}
      <div className="flex items-center gap-3.5 pb-5 border-b border-slate-100 dark:border-navy-800">
        <div className="relative">
          <img
            src={owner.avatar}
            alt={owner.name}
            className="w-14 h-14 rounded-2xl object-cover ring-2 ring-brand-500/20 shadow-sm"
          />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white dark:ring-navy-900">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
            {owner.type}
          </span>
          <h3 className="text-base font-bold text-navy-950 dark:text-white mt-1">{owner.name}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>Response time: {owner.responseRate}</span>
          </p>
        </div>
      </div>

      {/* Direct Contact Buttons */}
      <div className="pt-5 space-y-3">
        {/* Reveal Phone */}
        {showPhone ? (
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center animate-in fade-in duration-200">
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 block">Verified Owner Phone</span>
            <a 
              href={`tel:${owner.phone}`}
              className="text-lg font-black text-emerald-900 dark:text-emerald-200 hover:underline tracking-wider"
            >
              {owner.phone}
            </a>
          </div>
        ) : (
          <button
            onClick={() => setShowPhone(true)}
            className="w-full py-3.5 px-4 rounded-2xl bg-navy-900 dark:bg-slate-800 hover:bg-navy-800 dark:hover:bg-slate-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
          >
            <Phone className="w-4 h-4 text-brand-400" />
            <span>Contact Owner (Reveal Phone)</span>
          </button>
        )}

        {/* Send Enquiry CTA */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-600 hover:from-brand-500 hover:to-amber-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand-500/25 active:scale-95"
        >
          <Mail className="w-4 h-4" />
          <span>Send Enquiry to Owner</span>
        </button>

        {/* Safe notice */}
        <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-xl text-center">
          <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>Your contact details are encrypted and safe</span>
          </p>
        </div>
      </div>

      {/* Enquiry Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Send Enquiry to Owner"
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmitEnquiry} className="space-y-4">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-100 dark:border-navy-800 flex items-center gap-3">
            <img
              src={property.images?.[0]}
              alt={property.title}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="text-xs">
              <span className="font-bold text-navy-950 dark:text-white block line-clamp-1">{property.title}</span>
              <span className="text-brand-600 dark:text-brand-400 font-extrabold">{property.priceDisplay}</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Your Full Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Rahul Verma"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Phone Number</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="rahul@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Message for Owner</label>
            <textarea
              rows="3"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Free Enquiry</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
