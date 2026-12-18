'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import PageHero from '@/components/common/PageHero';
import { Search, Phone, MessageCircle, Mail, ArrowLeft, Briefcase, Building, MapPin, X } from 'lucide-react';
import directorsData from '@/data/directors.json';

interface Director {
  id: number;
  name?: string;
  designation?: string;
  image: string;
  region?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  bio?: string;
  bioKn?: string;
}

const ALL_DIRECTORS: Director[] = Array.isArray(directorsData)
  ? (directorsData as Director[])
  : [];

export default function DirectorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDirector, setSelectedDirector] = useState<Director | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handlePopState = () => {
      setSelectedDirector(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (selectedDirector) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedDirector]);

  const filteredDirectors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return ALL_DIRECTORS;

    return ALL_DIRECTORS.filter((d) => {
      const name = (d.name ?? '').toLowerCase();
      const designation = (d.designation ?? '').toLowerCase();
      const region = (d.region ?? '').toLowerCase();
      return name.includes(query) || designation.includes(query) || region.includes(query);
    });
  }, [searchQuery]);

  const handleSelectDirector = (director: Director) => {
    setSelectedDirector(director);
    window.history.pushState({ directorId: director.id }, '', `#director-${director.id}`);
  };

  const handleCloseDetail = () => {
    setSelectedDirector(null);
    if (window.location.hash.startsWith('#director-')) {
      window.history.back();
    }
  };

  const modalContent = selectedDirector ? (
    <div
      style={{ zIndex: 99999 }}
      className="fixed inset-0 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Dark Grey Overlay Backdrop */}
      <div
        onClick={handleCloseDetail}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Clean Light Card Modal with Fixed Header & Internal Scroll */}
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        {/* Pinned Top Close Bar - Always Visible Above Navbar */}
        <div className="shrink-0 bg-slate-50 px-6 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={handleCloseDetail}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-800 hover:text-sky-700 transition cursor-pointer"
          >
            <ArrowLeft size={16} /> Back to Directors
          </button>
          <button
            type="button"
            onClick={handleCloseDetail}
            className="text-slate-500 hover:text-slate-800 transition p-1.5 rounded-full hover:bg-slate-200 cursor-pointer"
            title="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content Area Inside Modal */}
        <div className="overflow-y-auto flex-1">
          {/* Dark Blue Header Banner */}
          <div className="bg-[#102A45] text-white pt-8 pb-6 px-6 text-center flex flex-col items-center">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {selectedDirector.name || 'Director'}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base font-normal mt-2 mb-6">
              {selectedDirector.designation || 'Board Member'}{' '}
              {selectedDirector.region ? `| ${selectedDirector.region}` : ''}
            </p>

            {/* Profile Image */}
            <div className="relative w-36 h-40 sm:w-44 sm:h-48 rounded-2xl border-4 border-white bg-slate-200 shadow-xl overflow-hidden shrink-0">
              <Image
                src={selectedDirector.image}
                alt={selectedDirector.name || 'Director'}
                fill
                unoptimized
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Modal Body */}
          <div className="pt-8 pb-10 px-6 sm:px-12 max-w-3xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600">
              {selectedDirector.region && (
                <div className="flex items-center gap-1.5 bg-slate-100 px-3.5 py-1.5 rounded-full font-medium">
                  <MapPin size={14} className="text-amber-600" />
                  <span>{selectedDirector.region} Region</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 bg-slate-100 px-3.5 py-1.5 rounded-full font-medium">
                <Briefcase size={14} className="text-amber-600" />
                <span>Board Member (KSSFCL)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 px-3.5 py-1.5 rounded-full font-medium">
                <Building size={14} className="text-amber-600" />
                <span>Karnataka State Souharda Federal Cooperative Ltd.</span>
              </div>
            </div>

            {/* Dynamic Professional Journey Section */}
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-6">
              <h3 className="font-extrabold text-slate-900 text-base">Professional Journey:</h3>

              {/* Kannada Bio with HTML Line Breaks */}
              {selectedDirector.bioKn && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-800 text-sm leading-relaxed">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">ಕನ್ನಡ ವಿವರ</h4>
                  <div dangerouslySetInnerHTML={{ __html: selectedDirector.bioKn }} />
                </div>
              )}

              {/* English Bio with HTML Line Breaks */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-700 text-sm leading-relaxed">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-1">English Biography</h4>
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      selectedDirector.bio ||
                      `${selectedDirector.name || 'This director'} serves as ${
                        selectedDirector.designation === 'President' || selectedDirector.designation === 'Vice - President'
                          ? 'the'
                          : 'a'
                      } ${selectedDirector.designation || 'Director'} representing the ${
                        selectedDirector.region || 'Karnataka'
                      } region at Karnataka State Souharda Federal Cooperative Ltd. With dedicated leadership in cooperative governance, ${
                        (selectedDirector.name || 'they').replace(/^(Sri\.|Sri|Smt\.)\s*/, '').split(' ')[0]
                      } plays a vital role in strengthening local cooperative institutions and driving socio-economic growth.`
                  }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-slate-100">
              {selectedDirector.phone && (
                <a
                  href={`tel:${selectedDirector.phone}`}
                  className="flex items-center gap-2 px-5 py-2.5 bg-sky-600 text-white rounded-xl text-xs font-bold hover:bg-sky-700 transition shadow-sm"
                >
                  <Phone size={14} /> Call Director
                </a>
              )}
              {selectedDirector.whatsapp && (
                <a
                  href={`https://wa.me/${selectedDirector.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition shadow-sm"
                >
                  <MessageCircle size={14} /> WhatsApp
                </a>
              )}
              {selectedDirector.email && (
                <a
                  href={`mailto:${selectedDirector.email}`}
                  className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900 transition shadow-sm"
                >
                  <Mail size={14} /> Send Email
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="relative min-h-screen bg-white text-slate-800 pb-16">
      {/* Render Modal via Portal so it ALWAYS sits above the site header */}
      {mounted && modalContent ? createPortal(modalContent, document.body) : null}

      {/* BASE PAGE CONTENT */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M0 40h40M40 0v40' fill='none' stroke='%23e2e8f0' stroke-width='1.5'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="relative z-10">
        <PageHero
          themeColor="blue"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Souharda', href: '/souharda' },
            { label: 'Board of Directors' },
          ]}
          title="BOARD OF DIRECTORS"
          subtitle="Meet the elected leadership body of Karnataka State Souharda Federal Cooperative Ltd."
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-8">
          {/* Search Input Bar */}
          <div className="bg-white/90 backdrop-blur-md p-3 rounded-2xl border border-slate-200/90 shadow-sm flex items-center gap-3 max-w-xl mx-auto">
            <Search className="w-5 h-5 text-slate-400 ml-2" />
            <input
              type="text"
              placeholder="Search director by name, title, or region..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-1 bg-transparent text-sm text-slate-800 focus:outline-none"
            />
          </div>

          {/* Directors Card Grid */}
          {filteredDirectors.length === 0 ? (
            <div className="text-center py-12 text-sm text-slate-500">
              No directors match your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
              {filteredDirectors.map((director) => {
                const displayName = director.name || 'Director';
                const displayDesignation = director.designation || 'Board Member';
                return (
                  <div
                    key={director.id}
                    onClick={() => handleSelectDirector(director)}
                    className="group cursor-pointer w-full max-w-[280px] bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col font-sans transform-gpu will-change-transform transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:border-sky-300"
                  >
                    <div className="relative w-full h-[320px] bg-slate-100 overflow-hidden">
                      <Image
                        src={director.image}
                        alt={displayName}
                        fill
                        unoptimized
                        className="object-cover object-top transform-gpu will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-115"
                        sizes="280px"
                      />

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#112A46] via-[#112A46]/80 to-transparent pt-8 pb-2 px-3 flex items-end justify-between transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] translate-y-2 group-hover:translate-y-0 z-10">
                        {director.region && (
                          <span className="text-[#C5A028] font-extrabold text-[12px] uppercase tracking-wider">
                            {director.region}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="h-[3px] bg-amber-400 w-full shrink-0 z-10" />

                    <div className="p-4 text-center flex-1 flex flex-col justify-between bg-white relative z-10">
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-sm leading-tight transition-colors duration-300 group-hover:text-sky-700">
                          {displayName}
                        </h3>
                        <p className="text-sky-600 text-xs font-semibold mt-1">
                          {displayDesignation}
                        </p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] font-bold text-sky-600 uppercase tracking-wide">
                        View Full Profile
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}