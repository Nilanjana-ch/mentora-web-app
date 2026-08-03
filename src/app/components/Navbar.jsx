'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '../../lib/auth-client';
import Image from 'next/image';

// NOTE: To make the "Mentora" name use the designer font (Playfair Display),
// you must include the Google Font link in your Root Layout (app/layout.js)
// inside the <head> tag:
// <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&display=swap" rel="stylesheet" />

export default function Navbar() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef(null);

  const { data: session, isPending } = authClient.useSession();

  // Close services dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="bg-white/95 backdrop-blur-md text-slate-800 border-b border-purple-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer group">
            {/* The Icon */}
            <span className="text-3xl transition-transform group-hover:scale-105">🎓</span>
            
            {/* 
               CHANGES MADE HERE:
               1. Applied 'font-[Playfair_Display]' for a designer serif look.
               2. Applied 'text-purple-900' for dark lavender.
               3. Applied 'italic' for extra style.
               4. Removed the span containing the full stop.
            */}
            <span 
              className="text-3xl font-[Playfair_Display] font-bold italic tracking-tight text-purple-900 transition-colors group-hover:text-purple-700"
              style={{ fontFamily: "'Playfair Display', serif" }} // Inline fallback if tailwind config isn't set up
            >
              Mentora
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="text-slate-700 hover:text-purple-600 transition-colors">
              Home
            </Link>
            <Link href="/all-opportunities" className="text-slate-700 hover:text-purple-600 transition-colors">
              All Opportunities
            </Link>
            
            {/* Services Mega-Menu Dropdown */}
            <div className="relative" ref={servicesRef}>
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="text-slate-700 hover:text-purple-600 flex items-center gap-1 transition-colors focus:outline-none py-2"
              >
                Services
                <svg className={`w-4 h-4 text-purple-500 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isServicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-3 w-[480px] bg-white border border-purple-100 rounded-2xl shadow-xl shadow-purple-500/10 p-5 z-50 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-2">Opportunities</p>
                    <Link href="/job-circulars" onClick={() => setIsServicesOpen(false)} className="block p-2.5 rounded-xl hover:bg-purple-50/70 transition-colors group">
                      <div className="font-semibold text-slate-800 group-hover:text-purple-700">Job Circulars</div>
                      <div className="text-xs text-slate-500 mt-0.5">Explore the latest career roles.</div>
                    </Link>
                    <Link href="/internships" onClick={() => setIsServicesOpen(false)} className="block p-2.5 rounded-xl hover:bg-purple-50/70 transition-colors group">
                      <div className="font-semibold text-slate-800 group-hover:text-purple-700">Internships</div>
                      <div className="text-xs text-slate-500 mt-0.5">Kickstart your career journey.</div>
                    </Link>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-2">Mentorship</p>
                    <Link href="/alumni-connect" onClick={() => setIsServicesOpen(false)} className="block p-2.5 rounded-xl hover:bg-purple-50/70 transition-colors group">
                      <div className="font-semibold text-slate-800 group-hover:text-purple-700">Alumni Connect</div>
                      <div className="text-xs text-slate-500 mt-0.5">Find mentors in your field.</div>
                    </Link>
                    <Link href="/events" onClick={() => setIsServicesOpen(false)} className="block p-2.5 rounded-xl hover:bg-purple-50/70 transition-colors group">
                      <div className="font-semibold text-slate-800 group-hover:text-purple-700">Events</div>
                      <div className="text-xs text-slate-500 mt-0.5">Webinars and alumni meetups.</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className="text-slate-700 hover:text-purple-600 transition-colors">
              About Us
            </Link>
            {session ? (
              <Link href="/dashboard" className="text-slate-700 hover:text-purple-600 transition-colors">
                Dashboard
              </Link>
            ) : null}

            {/* Dynamic Auth Section (Desktop) */}
            <div className="ml-2 flex items-center gap-3">
              {isPending ? (
                <div className="w-24 h-9 rounded-full bg-purple-100 animate-pulse" />
              ) : session ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-purple-50/80 pr-3 pl-1 py-1 rounded-full border border-purple-200/60">
                    <div className="w-7 h-7 rounded-full bg-purple-200 text-purple-800 flex items-center justify-center font-bold text-xs overflow-hidden">
                      {session.user.image ? (
                        <img
                          src={session.user.image}
                          alt={session.user.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        session.user.name?.charAt(0).toUpperCase()
                      )}
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      {session.user.name}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      authClient.signOut({
                        fetchOptions: { onSuccess: () => router.push('/') },
                      })
                    }
                    className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white px-5 py-2.5 rounded-full font-bold uppercase tracking-wider text-xs shadow-md shadow-purple-500/20 transition-all hover:shadow-purple-500/30"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/auth/login"
                    className="flex items-center gap-1.5 text-slate-700 hover:text-purple-600 transition-colors text-sm font-medium px-3 py-2"
                  >
                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Login
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white px-6 py-2.5 rounded-full font-bold uppercase tracking-wider text-xs shadow-md shadow-purple-500/20 transition-all hover:shadow-purple-500/30"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="text-slate-700 hover:text-purple-600 focus:outline-none p-1 rounded-lg"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Sidebar Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-purple-100 px-4 pt-3 pb-6 space-y-3 transition">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 text-slate-800 hover:bg-purple-50 rounded-xl font-medium transition-colors">
            Home
          </Link>
          <Link href="/all-opportunities" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 text-slate-800 hover:bg-purple-50 rounded-xl font-medium transition-colors">
            All Opportunities
          </Link>
          
          <div className="pl-3 border-l-2 border-purple-500 space-y-2 my-2">
            <p className="text-xs font-bold text-purple-600 uppercase tracking-wider">Services</p>
            <Link href="/job-circulars" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 px-3 text-sm text-slate-700 hover:text-purple-600 transition-colors">
              Job Circulars
            </Link>
            <Link href="/internships" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 px-3 text-sm text-slate-700 hover:text-purple-600 transition-colors">
              Internships
            </Link>
            <Link href="/alumni-connect" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 px-3 text-sm text-slate-700 hover:text-purple-600 transition-colors">
              Alumni Connect
            </Link>
          </div>

          <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 text-slate-800 hover:bg-purple-50 rounded-xl font-medium transition-colors">
            About Us
          </Link>
          {session ? (
            <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 text-slate-800 hover:bg-purple-50 rounded-xl font-medium transition-colors">
              Dashboard
            </Link>
          ) : null}
          
          {/* Dynamic Auth Section (Mobile) */}
          <div className="pt-3 border-t border-purple-100">
            {isPending ? (
              <div className="w-full h-11 rounded-full bg-purple-100 animate-pulse mt-2" />
            ) : session ? (
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3 px-3 py-2 bg-purple-50/70 rounded-2xl border border-purple-100">
                  <div className="w-9 h-9 rounded-full bg-purple-200 text-purple-800 flex items-center justify-center font-bold overflow-hidden">
                    {session.user.image ? (
                      <img
                        src={session.user.image}
                        alt={session.user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      session.user.name?.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{session.user.name}</p>
                    <p className="text-xs text-slate-500">{session.user.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    authClient.signOut({
                      fetchOptions: { onSuccess: () => router.push('/') },
                    });
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white py-3 rounded-full font-bold uppercase tracking-wider text-sm shadow-md shadow-purple-500/20 transition-all"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-3 pt-1">
                <Link
                  href="/auth/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2.5 px-3 text-center text-sm font-medium border border-purple-200 rounded-xl text-slate-700 hover:bg-purple-50 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-full font-bold uppercase tracking-wider text-sm shadow-md shadow-purple-500/20 transition-all"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}