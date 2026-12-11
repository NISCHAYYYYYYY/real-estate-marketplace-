import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProperties } from '../data/propertiesData';
import { useToast } from './ToastContext';
import { useAuth } from './AuthContext';

const PropertyContext = createContext(null);

export const PropertyProvider = ({ children }) => {
  const { showToast } = useToast();
  const { user } = useAuth();

  // Load properties from localStorage or fall back to initialProperties
  const [properties, setProperties] = useState(() => {
    try {
      const stored = localStorage.getItem('backstreet_properties') || localStorage.getItem('estatehub_properties');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Ensure initial properties exist alongside user-created ones
        const userCreated = parsed.filter(p => !initialProperties.some(init => init.id === p.id));
        return [...userCreated, ...initialProperties];
      }
      return initialProperties;
    } catch {
      return initialProperties;
    }
  });

  // Favorites state
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem('backstreet_favorites') || localStorage.getItem('estatehub_favorites');
      return stored ? JSON.parse(stored) : ["prop-1", "prop-5"];
    } catch {
      return ["prop-1", "prop-5"];
    }
  });

  // Enquiries received/sent
  const [inquiries, setInquiries] = useState(() => {
    try {
      const stored = localStorage.getItem('backstreet_inquiries') || localStorage.getItem('estatehub_inquiries');
      return stored ? JSON.parse(stored) : [
        {
          id: "inq-1",
          propertyId: "prop-1",
          propertyTitle: "Sobha Dream Acres 3 BHK Ultra Luxury Apartment",
          applicantName: "Priya Nair",
          applicantEmail: "priya.nair@gmail.com",
          applicantPhone: "+91 98711 54320",
          message: "Hi Rajesh, I am interested in scheduling a site visit this Saturday at 11 AM. Is the property still available?",
          date: "2026-11-12",
          status: "New"
        },
        {
          id: "inq-2",
          propertyId: "prop-1",
          propertyTitle: "Sobha Dream Acres 3 BHK Ultra Luxury Apartment",
          applicantName: "Vikram Sen",
          applicantEmail: "vikram.sen@outlook.com",
          applicantPhone: "+91 99012 34567",
          message: "Are there any bank approvals ready with HDFC or SBI for home loans on this flat?",
          date: "2026-11-10",
          status: "Contacted"
        }
      ];
    } catch {
      return [];
    }
  });

  // Save properties to localStorage when updated
  useEffect(() => {
    try {
      localStorage.setItem('backstreet_properties', JSON.stringify(properties));
    } catch (e) {
      console.error("Failed to save properties to localStorage", e);
    }
  }, [properties]);

  // Save favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('backstreet_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error("Failed to save favorites to localStorage", e);
    }
  }, [favorites]);

  // Save inquiries to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('backstreet_inquiries', JSON.stringify(inquiries));
    } catch (e) {
      console.error("Failed to save inquiries to localStorage", e);
    }
  }, [inquiries]);

  const toggleFavorite = (propertyId) => {
    setFavorites((prev) => {
      const exists = prev.includes(propertyId);
      if (exists) {
        showToast('Removed from your saved properties', 'info');
        return prev.filter((id) => id !== propertyId);
      } else {
        showToast('Saved to your favorites!', 'success');
        return [...prev, propertyId];
      }
    });
  };

  const isFavorite = (propertyId) => favorites.includes(propertyId);

  // Helper to format currency in Indian format
  const formatIndianPrice = (num, rentOrBuy) => {
    const val = Number(num);
    if (rentOrBuy === 'rent') {
      return `₹${val.toLocaleString('en-IN')}/mo`;
    }
    if (val >= 10000000) {
      const cr = (val / 10000000).toFixed(2);
      return `₹${cr.replace(/\.00$/, '')} Cr`;
    }
    if (val >= 100000) {
      const lakh = (val / 100000).toFixed(2);
      return `₹${lakh.replace(/\.00$/, '')} Lakh`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  // Add new property
  const addProperty = (newPropertyData) => {
    const numPrice = Number(newPropertyData.price) || 5000000;
    const formattedPrice = formatIndianPrice(numPrice, newPropertyData.rentOrBuy);

    const defaultImages = [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ];

    const imagesToUse = newPropertyData.images && newPropertyData.images.length > 0 
      ? newPropertyData.images 
      : defaultImages;

    const property = {
      id: `prop-${Date.now()}`,
      title: newPropertyData.title || "Modern Residential Property",
      tagline: newPropertyData.tagline || "Prime Location with Premium Amenities",
      price: numPrice,
      priceDisplay: formattedPrice,
      rentOrBuy: newPropertyData.rentOrBuy || "buy",
      propertyType: newPropertyData.propertyType || "Apartment",
      bhk: Number(newPropertyData.bhk) || 3,
      bathrooms: Number(newPropertyData.bathrooms) || 2,
      balconies: Number(newPropertyData.balconies) || 1,
      areaSqFt: Number(newPropertyData.areaSqFt) || 1500,
      carpetAreaSqFt: Number(newPropertyData.carpetAreaSqFt) || Math.round((Number(newPropertyData.areaSqFt) || 1500) * 0.78),
      furnishing: newPropertyData.furnishing || "Semi-Furnished",
      facing: newPropertyData.facing || "East",
      floor: newPropertyData.floor || "5th of 15 Floors",
      ageOfProperty: "Ready to Move",
      possession: "Immediate",
      verified: true,
      featured: true,
      city: newPropertyData.city || "Bangalore",
      cityId: (newPropertyData.city || "bangalore").toLowerCase().replace(/\s+/g, ''),
      locality: newPropertyData.locality || "Prime Tech Hub",
      address: newPropertyData.address || `${newPropertyData.locality || 'Prime Locality'}, ${newPropertyData.city || 'Bangalore'}`,
      description: newPropertyData.description || "A beautifully crafted residence featuring modern architecture, abundant natural sunlight, premium bathroom fittings, and superior cross-ventilation in a gated residential community.",
      images: imagesToUse,
      owner: {
        name: user?.name || newPropertyData.ownerName || "Rajesh Sharma",
        type: "Verified Owner",
        phone: user?.phone || newPropertyData.phone || "+91 98450 12890",
        email: user?.email || newPropertyData.email || "owner@backstreetproperties.in",
        avatar: user?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        rating: 5.0,
        responseRate: "Under 15 mins",
        memberSince: "2026"
      },
      amenities: newPropertyData.amenities && newPropertyData.amenities.length > 0 
        ? newPropertyData.amenities 
        : ["parking", "security", "power_backup", "lift", "gym", "clubhouse"],
      landmarks: [
        { name: "Nearest Metro Station", distance: "1.2 km" },
        { name: "IT Tech Park", distance: "2.5 km" },
        { name: "Multi-specialty Hospital", distance: "1.8 km" }
      ],
      maintenanceFee: "₹3,500/month",
      createdAt: new Date().toISOString().split('T')[0]
    };

    setProperties((prev) => [property, ...prev]);
    showToast("🎉 Property listed successfully!", "success");
    return property;
  };

  const deleteProperty = (id) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
    showToast("Property listing removed", "info");
  };

  const sendInquiry = (inquiryData) => {
    const newInquiry = {
      id: `inq-${Date.now()}`,
      propertyId: inquiryData.propertyId,
      propertyTitle: inquiryData.propertyTitle,
      applicantName: inquiryData.name,
      applicantEmail: inquiryData.email,
      applicantPhone: inquiryData.phone,
      message: inquiryData.message,
      date: new Date().toISOString().split('T')[0],
      status: "New"
    };

    setInquiries((prev) => [newInquiry, ...prev]);
    showToast("Enquiry sent to the owner! They will contact you shortly.", "success");
    return newInquiry;
  };

  const getPropertyById = (id) => {
    return properties.find((p) => String(p.id) === String(id));
  };

  return (
    <PropertyContext.Provider
      value={{
        properties,
        favorites,
        inquiries,
        toggleFavorite,
        isFavorite,
        addProperty,
        deleteProperty,
        sendInquiry,
        getPropertyById,
        formatIndianPrice
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperty = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperty must be used within a PropertyProvider');
  }
  return context;
};
