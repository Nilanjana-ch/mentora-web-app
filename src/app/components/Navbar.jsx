'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '../../lib/auth-client';
import Image from 'next/image';

export default function Navbar() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef(null);

  // Better-Auth Session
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
    <nav className="bg-[#0B122C] text-white border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <span className="text-3xl">🎓</span>
            <span className="text-2xl font-bold tracking-tight text-white">Mentora</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="text-white transition">Home</Link>
            <Link href="/all-opportunities" className="block px-3 text-white rounded-lg">All Opportunities</Link>
            
            {/* Services Mega-Menu Dropdown */}
            <div className="relative" ref={servicesRef}>
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="text-white flex items-center gap-1 transition focus:outline-none py-2"
              >
                Services
                <svg className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isServicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-3 w-[480px] bg-[#0F183D] border border-gray-700 rounded-xl shadow-2xl p-5 z-50 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#884EA0] mb-2">Opportunities</p>
                    <Link href="/job-circulars" onClick={() => setIsServicesOpen(false)} className="block p-2 rounded-lg hover:bg-slate-800 transition">
                      <div className="font-semibold text-white">Job Circulars</div>
                      <div className="text-xs text-gray-400 mt-0.5">Explore the latest career roles.</div>
                    </Link>
                    <Link href="/internships" onClick={() => setIsServicesOpen(false)} className="block p-2 rounded-lg hover:bg-slate-800 transition">
                      <div className="font-semibold text-white">Internships</div>
                      <div className="text-xs text-gray-400 mt-0.5">Kickstart your career journey.</div>
                    </Link>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#884EA0] mb-2">Mentorship</p>
                    <Link href="/alumni-connect" onClick={() => setIsServicesOpen(false)} className="block p-2 rounded-lg hover:bg-slate-800 transition">
                      <div className="font-semibold text-white">Alumni Connect</div>
                      <div className="text-xs text-gray-400 mt-0.5">Find mentors in your field.</div>
                    </Link>
                    <Link href="/events" onClick={() => setIsServicesOpen(false)} className="block p-2 rounded-lg hover:bg-slate-800 transition">
                      <div className="font-semibold text-white">Events</div>
                      <div className="text-xs text-gray-400 mt-0.5">Webinars and alumni meetups.</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className="text-white transition">About Us</Link>
            {session ? <Link href="/dashboard" className="text-white transition">Dashboard</Link> : null}


            {/* Dynamic Auth Section (Desktop) */}
            <div className="ml-2 flex items-center gap-3">
              {isPending ? (
                <div className="w-24 h-9 rounded-full bg-gray-800 animate-pulse" />
              ) : session ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-[#0F183D] pr-3 pl-1 py-1 rounded-full border border-gray-700">
                    <div className="w-7 h-7 rounded-full bg-[#6F2DA8]/30 text-white flex items-center justify-center font-bold text-xs overflow-hidden">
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
                    <span className="text-sm font-medium text-gray-200">
                      {session.user.name}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      authClient.signOut({
                        fetchOptions: { onSuccess: () => router.push('/') },
                      })
                    }
                    className="bg-pink-800 hover:bg-pink-950 text-white px-5 py-2.5 rounded-full font-bold uppercase tracking-wider text-xs shadow-md transition"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/auth/login"
                    className="flex items-center gap-1.5 text-gray-300 transition text-sm font-medium px-3 py-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Login
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="bg-pink-800 hover:bg-pink-950 text-white px-6 py-2.5 rounded-full font-bold uppercase tracking-wider text-xs shadow-md transition"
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
              className="text-white focus:outline-none"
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
        <div className="lg:hidden bg-[#0F183D] border-t border-gray-800 px-4 pt-2 pb-6 space-y-3 transition">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 text-white rounded-lg">Home</Link>
          <Link href="/all-opportunities" className="block px-3 text-white rounded-lg">All Opportunities</Link>
          
          <div className="pl-3 border-l-2 border-[#6F2DA8] space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase">Services</p>
            <Link href="/job-circulars" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 px-3 text-sm text-white">Job Circulars</Link>
            <Link href="/internships" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 px-3 text-sm text-white">Internships</Link>
            <Link href="/alumni-connect" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 px-3 text-sm text-white">Alumni Connect</Link>
          </div>

          <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 text-white rounded-lg">About Us</Link>
          {session ? <Link href="/dashboard" className="text-white transition">Dashboard</Link> : null}
          
          {/* Dynamic Auth Section (Mobile) */}
          <div className="pt-2 border-t border-gray-800">
            {isPending ? (
              <div className="w-full h-11 rounded-full bg-gray-800 animate-pulse mt-2" />
            ) : session ? (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 px-3 py-2">
                  <div className="w-9 h-9 rounded-full bg-[#6F2DA8]/30 text-white flex items-center justify-center font-bold overflow-hidden">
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
                    <p className="text-sm font-medium text-white">{session.user.name}</p>
                    <p className="text-xs text-gray-400">{session.user.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    authClient.signOut({
                      fetchOptions: { onSuccess: () => router.push('/') },
                    });
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-pink-800 hover:bg-pink-950 text-white py-3 rounded-full font-bold uppercase tracking-wider text-sm transition"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-3 pt-2">
                <Link
                  href="/auth/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 px-3 text-center text-sm font-medium border border-gray-700 rounded-lg text-white transition"
                >
                  Login
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center bg-pink-800 hover:bg-pink-950 text-white py-3 rounded-full font-bold uppercase tracking-wider text-sm transition"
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