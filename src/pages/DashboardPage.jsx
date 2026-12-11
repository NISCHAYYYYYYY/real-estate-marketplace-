import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Building, 
  MessageSquare, 
  Heart, 
  UserCheck, 
  PlusCircle, 
  Trash2, 
  Phone, 
  Mail, 
  Calendar, 
  ShieldCheck,
  Building2
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';
import { PropertyCard } from '../components/property/PropertyCard';

export const DashboardPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'properties';

  const { properties, favorites, inquiries, deleteProperty } = useProperty();
  const { user, loginAsDemo } = useAuth();

  const handleTabChange = (tab) => {
    setSearchParams({ tab });
  };

  // Filter properties belonging to owner or fallback
  const myProperties = properties.filter((p) => 
    p.owner?.name?.toLowerCase() === (user?.name || 'Rajesh Sharma').toLowerCase() ||
    p.id.startsWith('prop-') && Number(p.id.split('-')[1]) > 1000 // recently created
  );

  const favoritedProperties = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 py-10 font-sans transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Banner */}
        <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-navy-800 shadow-soft mb-8 transition-colors duration-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={user?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"}
                  alt={user?.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-brand-500/20 shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white dark:ring-navy-900">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-navy-950 dark:text-white">{user?.name || "Rajesh Sharma"}</h1>
                  <span className="text-xs font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                    Verified {user?.role || "Owner"}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                  <span>{user?.email || "rajesh.sharma@backstreetproperties.in"}</span>
                  <span>•</span>
                  <span>{user?.phone || "+91 98450 12890"}</span>
                </p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => loginAsDemo('owner')}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-brand-50 dark:hover:bg-brand-900/30 hover:text-brand-700 dark:hover:text-brand-300 text-slate-600 dark:text-slate-300 transition-colors"
                  >
                    Demo: Rajesh (Owner)
                  </button>
                  <button
                    onClick={() => loginAsDemo('buyer')}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-brand-50 dark:hover:bg-brand-900/30 hover:text-brand-700 dark:hover:text-brand-300 text-slate-600 dark:text-slate-300 transition-colors"
                  >
                    Demo: Priya (Buyer)
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Action CTA */}
            <div className="flex items-center gap-3">
              <Link
                to="/post-property"
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-600 hover:from-brand-500 hover:to-amber-500 text-white font-bold text-sm shadow-md shadow-brand-500/25 flex items-center gap-2 transition-all hover:scale-105"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post New Property</span>
              </Link>
            </div>

          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-navy-800 text-center">
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <span className="text-2xl font-black text-navy-950 dark:text-white block">{myProperties.length}</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Listed Properties</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <span className="text-2xl font-black text-brand-600 dark:text-brand-400 block">{inquiries.length}</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Inquiries Received</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <span className="text-2xl font-black text-navy-950 dark:text-white block">{favorites.length}</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Saved Favorites</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 block">100%</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Profile Health</span>
            </div>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex gap-2 border-b border-slate-200 dark:border-navy-800 mb-8 overflow-x-auto pb-1">
          {[
            { id: 'properties', label: 'My Listed Properties', count: myProperties.length, icon: Building },
            { id: 'inquiries', label: 'Inquiries Received', count: inquiries.length, icon: MessageSquare },
            { id: 'favorites', label: 'Saved Properties', count: favoritedProperties.length, icon: Heart },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 py-3 px-5 rounded-2xl font-bold text-sm transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-navy-900 dark:bg-brand-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-navy-800 text-slate-700 dark:text-slate-300'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: My Listed Properties */}
        {activeTab === 'properties' && (
          <div className="space-y-6">
            {myProperties.length === 0 ? (
              <div className="bg-white dark:bg-navy-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-navy-800">
                <Building2 className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-navy-950 dark:text-white">No properties listed yet</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 mb-6">
                  List your apartment or house for free to start getting inquiries from verified buyers.
                </p>
                <Link
                  to="/post-property"
                  className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs"
                >
                  Post Property Now
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myProperties.map((prop) => (
                  <div key={prop.id} className="relative group bg-white dark:bg-navy-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-navy-800 shadow-soft">
                    <img
                      src={prop.images?.[0]}
                      alt={prop.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase">{prop.rentOrBuy}</span>
                        <span className="text-lg font-black text-navy-950 dark:text-white">{prop.priceDisplay}</span>
                      </div>
                      <h4 className="font-bold text-navy-950 dark:text-white text-sm line-clamp-1 mb-1">{prop.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{prop.locality}, {prop.city}</p>

                      <div className="pt-3 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between gap-2">
                        <Link
                          to={`/property/${prop.id}`}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
                        >
                          View Live
                        </Link>
                        <button
                          onClick={() => deleteProperty(prop.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl transition-colors"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Inquiries Received */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="bg-white dark:bg-navy-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-navy-800">
                <MessageSquare className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-navy-950 dark:text-white">No inquiries received yet</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Inquiries from buyers will appear here in real time.</p>
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-white dark:bg-navy-900 rounded-3xl p-6 border border-slate-200/80 dark:border-navy-800 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300">
                        {inq.status}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{inq.date}</span>
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-navy-950 dark:text-white">
                      Inquiry for: <span className="text-brand-600 dark:text-brand-400">{inq.propertyTitle}</span>
                    </h4>

                    <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl text-xs text-slate-700 dark:text-slate-300 italic border border-slate-100 dark:border-navy-800">
                      "{inq.message}"
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400 pt-1">
                      <span className="flex items-center gap-1.5 text-navy-900 dark:text-white font-bold">
                        <UserCheck className="w-4 h-4 text-emerald-500" />
                        <span>{inq.applicantName}</span>
                      </span>
                      <a href={`tel:${inq.applicantPhone}`} className="flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{inq.applicantPhone}</span>
                      </a>
                      <a href={`mailto:${inq.applicantEmail}`} className="flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span>{inq.applicantEmail}</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${inq.applicantPhone}`}
                      className="px-4 py-2.5 rounded-xl bg-navy-900 dark:bg-brand-600 hover:bg-navy-800 dark:hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-400 dark:text-white" />
                      <span>Call Buyer</span>
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: Saved Favorites */}
        {activeTab === 'favorites' && (
          <div>
            {favoritedProperties.length === 0 ? (
              <div className="bg-white dark:bg-navy-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-navy-800">
                <Heart className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-navy-950 dark:text-white">No saved properties</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">Click the heart icon on any listing to save it for later review.</p>
                <Link to="/properties" className="px-6 py-2.5 rounded-xl bg-navy-900 dark:bg-brand-600 text-white font-bold text-xs">
                  Browse Properties
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoritedProperties.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
