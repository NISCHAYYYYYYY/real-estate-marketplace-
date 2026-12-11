import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  Trash2, 
  ArrowRight, 
  ArrowLeft, 
  Plus, 
  Sparkles, 
  Check 
} from 'lucide-react';
import { useProperty } from '../../context/PropertyContext';
import { useAuth } from '../../context/AuthContext';
import { amenitiesList } from '../../data/amenitiesData';
import { Modal } from '../common/Modal';

export const PostPropertyWizard = () => {
  const navigate = useNavigate();
  const { addProperty } = useProperty();
  const { user } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [createdProperty, setCreatedProperty] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    ownerName: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    rentOrBuy: 'buy',
    propertyType: 'Apartment',
    city: 'Bangalore',
    locality: '',
    address: '',
    price: '',
    title: '',
    bhk: 3,
    bathrooms: 2,
    balconies: 1,
    areaSqFt: 1500,
    furnishing: 'Semi-Furnished',
    description: '',
    amenities: ['parking', 'security', 'power_backup', 'lift'],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
    ]
  });

  const [newImageUrl, setNewImageUrl] = useState('');

  const samplePhotoPresets = [
    { label: "Modern Villa", url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80" },
    { label: "Luxury Interior", url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80" },
    { label: "High-Rise Living", url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80" },
    { label: "Cozy Bedroom", url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80" },
  ];

  const handleAddImageUrl = () => {
    if (!newImageUrl || !newImageUrl.startsWith('http')) {
      alert('Please enter a valid image URL');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, newImageUrl]
    }));
    setNewImageUrl('');
  };

  const handleAddPresetPhoto = (url) => {
    if (formData.images.includes(url)) return;
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, url]
    }));
  };

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleAmenityToggle = (id) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(id);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((item) => item !== id)
          : [...prev.amenities, id]
      };
    });
  };

  // Step Validation
  const validateStep = () => {
    if (currentStep === 1) {
      if (!formData.ownerName.trim() || !formData.phone.trim() || !formData.email.trim()) {
        alert("Please enter your name, phone number, and email address.");
        return false;
      }
    } else if (currentStep === 2) {
      if (!formData.title.trim() || !formData.locality.trim() || !formData.price) {
        alert("Please provide the property title, locality, and expected price.");
        return false;
      }
    } else if (currentStep === 3) {
      if (!formData.areaSqFt || formData.areaSqFt <= 0) {
        alert("Please specify a valid area in square feet.");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep((prev) => Math.min(4, prev + 1));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    const property = addProperty(formData);
    setCreatedProperty(property);
    setShowSuccessModal(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Stepper Progress Bar */}
      <div className="mb-10">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {[
            { step: 1, label: "Owner & Type" },
            { step: 2, label: "Location & Price" },
            { step: 3, label: "Specs & Amenities" },
            { step: 4, label: "Photos & Review" },
          ].map((item) => (
            <div key={item.step} className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
                  currentStep === item.step
                    ? 'bg-brand-600 text-white ring-4 ring-brand-100 dark:ring-brand-950/80'
                    : currentStep > item.step
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 dark:bg-navy-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                {currentStep > item.step ? <Check className="w-5 h-5" /> : item.step}
              </div>
              <span className={`text-xs mt-2 font-semibold hidden sm:block ${
                currentStep >= item.step ? 'text-navy-950 dark:text-white' : 'text-slate-400 dark:text-slate-500'
              }`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Form Container */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-navy-800 shadow-soft transition-colors duration-200">
        <form onSubmit={handleSubmit}>
          
          {/* STEP 1: Owner Info & Intent */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="border-b border-slate-100 dark:border-navy-800 pb-4">
                <h3 className="text-xl font-bold text-navy-950 dark:text-white">Basic Information & Ownership</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Provide your contact details so genuine buyers can reach you</p>
              </div>

              {/* Sell or Rent Selector */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                  I Want To:
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 'buy', label: 'Sell Property', sub: 'For outright purchase' },
                    { id: 'rent', label: 'Rent / Lease', sub: 'For monthly rental' }
                  ].map((option) => (
                    <div
                      key={option.id}
                      onClick={() => setFormData({ ...formData, rentOrBuy: option.id })}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        formData.rentOrBuy === option.id
                          ? 'border-brand-600 bg-brand-50/50 dark:bg-brand-950/40 shadow-sm'
                          : 'border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-950/40 hover:border-slate-300 dark:hover:border-navy-700'
                      }`}
                    >
                      <span className="font-bold text-navy-950 dark:text-white text-sm block">{option.label}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{option.sub}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Owner Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Owner Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    placeholder="e.g. Ramesh Chandra"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98450 12345"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ramesh@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              {/* Property Type Selector */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                  Property Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {["Apartment", "Villa", "Independent House", "Penthouse", "Plot"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, propertyType: type })}
                      className={`py-3 px-3 rounded-xl text-xs font-bold border transition-all text-center ${
                        formData.propertyType === type
                          ? 'bg-navy-900 dark:bg-brand-600 border-navy-900 dark:border-brand-600 text-white shadow-sm'
                          : 'bg-slate-50 dark:bg-navy-950 border-slate-200 dark:border-navy-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-navy-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Location & Pricing */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="border-b border-slate-100 dark:border-navy-800 pb-4">
                <h3 className="text-xl font-bold text-navy-950 dark:text-white">Property Location & Pricing</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Accurate location and pricing attract serious, verified inquiries</p>
              </div>

              {/* Property Title */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Property Title / Headline *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Prestige Lake Ridge 3 BHK Lake-Facing Corner Apartment"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              {/* City & Locality */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">City *</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                  >
                    <option value="Bangalore">Bangalore</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Pune">Pune</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Coimbatore">Coimbatore</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Locality / Landmark *</label>
                  <input
                    type="text"
                    required
                    value={formData.locality}
                    onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                    placeholder="e.g. Indiranagar, Bandra West, Hitec City"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              {/* Full Address */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Complete Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="e.g. Tower 3, Flat 1204, Prestige Lake Ridge, Off Kanakapura Road"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              {/* Price */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {formData.rentOrBuy === 'buy' ? 'Expected Selling Price (₹) *' : 'Monthly Rent (₹ / month) *'}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder={formData.rentOrBuy === 'buy' ? "e.g. 12500000 (1.25 Cr)" : "e.g. 45000"}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm font-bold focus:outline-none focus:border-brand-500"
                  />
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                  {formData.rentOrBuy === 'buy' 
                    ? 'Tip: 1 Crore = 10,000,000 | 85 Lakh = 8,500,000' 
                    : 'Maintenance can be collected separately or included'}
                </span>
              </div>
            </div>
          )}

          {/* STEP 3: Specifications & Amenities */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="border-b border-slate-100 dark:border-navy-800 pb-4">
                <h3 className="text-xl font-bold text-navy-950 dark:text-white">Property Dimensions & Features</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Detail rooms, square footage, and society amenities</p>
              </div>

              {/* BHK & Baths & Area */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Bedrooms (BHK)</label>
                  <select
                    value={formData.bhk}
                    onChange={(e) => setFormData({ ...formData, bhk: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm font-semibold focus:outline-none focus:border-brand-500"
                  >
                    <option value={1}>1 BHK</option>
                    <option value={2}>2 BHK</option>
                    <option value={3}>3 BHK</option>
                    <option value={4}>4 BHK</option>
                    <option value={5}>5+ BHK</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Bathrooms</label>
                  <select
                    value={formData.bathrooms}
                    onChange={(e) => setFormData({ ...formData, bathrooms: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm font-semibold focus:outline-none focus:border-brand-500"
                  >
                    <option value={1}>1 Bath</option>
                    <option value={2}>2 Baths</option>
                    <option value={3}>3 Baths</option>
                    <option value={4}>4 Baths</option>
                    <option value={5}>5+ Baths</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Super Area (Sq.Ft) *</label>
                  <input
                    type="number"
                    required
                    value={formData.areaSqFt}
                    onChange={(e) => setFormData({ ...formData, areaSqFt: Number(e.target.value) })}
                    placeholder="1500"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm font-semibold focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Furnishing</label>
                  <select
                    value={formData.furnishing}
                    onChange={(e) => setFormData({ ...formData, furnishing: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm font-semibold focus:outline-none focus:border-brand-500"
                  >
                    <option value="Semi-Furnished">Semi-Furnished</option>
                    <option value="Fully Furnished">Fully Furnished</option>
                    <option value="Unfurnished">Unfurnished</option>
                  </select>
                </div>
              </div>

              {/* Amenities Checkboxes */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-3">
                  Select Society Amenities (Included)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {amenitiesList.map((item) => {
                    const isSelected = formData.amenities.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleAmenityToggle(item.id)}
                        className={`p-3 rounded-xl border cursor-pointer text-xs font-semibold flex items-center gap-2 transition-all ${
                          isSelected
                            ? 'bg-brand-50 dark:bg-brand-950/50 border-brand-500 text-brand-900 dark:text-brand-300 shadow-xs'
                            : 'bg-slate-50 dark:bg-navy-950 border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-600'
                        }`}>
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                        <span className="truncate">{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Photos Upload & Description */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="border-b border-slate-100 dark:border-navy-800 pb-4">
                <h3 className="text-xl font-bold text-navy-950 dark:text-white">Property Photographs & Summary</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Listings with 3+ high-definition photos receive 4x more viewings</p>
              </div>

              {/* Property Description */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Full Description & Special Features
                </label>
                <textarea
                  rows="4"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the interior woodwork, view from the balcony, ventilation, Vastu compliance, parking slot details..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              {/* Photo Upload Zone */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                  Property Photographs ({formData.images.length} added)
                </label>

                {/* Images Preview Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="relative group rounded-2xl overflow-hidden aspect-video bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
                      <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      {idx === 0 && (
                        <span className="absolute bottom-1.5 left-1.5 bg-navy-950/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                          Cover Photo
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Add Custom URL */}
                <div className="flex gap-2 mb-4">
                  <input
                    type="url"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Paste image URL (https://...)"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    className="px-4 py-2.5 bg-slate-900 dark:bg-brand-600 hover:bg-slate-800 dark:hover:bg-brand-500 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Add Photo
                  </button>
                </div>

                {/* Quick Preset Photos (Instant Click) */}
                <div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-2">
                    Or select sample high-res photos:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {samplePhotoPresets.map((preset, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleAddPresetPhoto(preset.url)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-brand-50 dark:hover:bg-brand-900/40 hover:text-brand-700 dark:hover:text-brand-300 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Form Actions (Back / Next / Submit) */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-50 dark:hover:bg-navy-800 flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : <div />}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-navy-900 dark:bg-brand-600 hover:bg-brand-600 dark:hover:bg-brand-500 text-white font-bold text-sm flex items-center gap-2 transition-colors shadow-md"
              >
                <span>Continue to Step {currentStep + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-amber-600 hover:from-brand-500 hover:to-amber-500 text-white font-black text-sm flex items-center gap-2 shadow-lg shadow-brand-500/30 transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>Publish Listing Now (FREE)</span>
              </button>
            )}
          </div>

        </form>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        maxWidth="max-w-md"
      >
        <div className="text-center py-4 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto ring-8 ring-emerald-50 dark:ring-emerald-950/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h3 className="text-2xl font-black text-navy-950 dark:text-white">Property Listed Successfully!</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xs mx-auto">
            Your listing is now live on Backstreet Properties! Genuine prospective buyers can view details and send inquiries.
          </p>

          <div className="pt-4 flex flex-col gap-2">
            <button
              onClick={() => {
                setShowSuccessModal(false);
                if (createdProperty) navigate(`/property/${createdProperty.id}`);
              }}
              className="w-full py-3 rounded-xl bg-brand-600 text-white font-bold text-sm shadow-md hover:bg-brand-500 transition-colors"
            >
              View My Live Listing
            </button>
            <button
              onClick={() => {
                setShowSuccessModal(false);
                navigate('/dashboard');
              }}
              className="w-full py-3 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-200 dark:hover:bg-navy-700 transition-colors"
            >
              Go to Owner Dashboard
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
