import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0B122C] text-gray-400 pt-12">
      
      {/* ৪ কলামের গ্রিড লেআউট */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-gray-800">
        
        {/* ১ম কলাম: সংক্ষিপ্ত বর্ণনা */}
        <div>
          <h3 className="text-white font-bold mb-4 relative inline-block">
            About Us
            <span className="absolute bottom-[-4px] left-0 w-6 h-[2px] bg-[#FF4500]"></span>
          </h3>
          <p className="text-xs leading-relaxed">
            Mentora bridges the gap between students, faculty, and alumni for better academic and career growth.
          </p>
        </div>

        {/* ২য় কলাম: প্ল্যাটফর্ম লিংক */}
        <div>
          <h3 className="text-white font-bold mb-4 relative inline-block">
            Links
            <span className="absolute bottom-[-4px] left-0 w-6 h-[2px] bg-[#FF4500]"></span>
          </h3>
          <ul className="text-xs space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Academic Feed</a></li>
            <li><a href="#" className="hover:text-white">Our Team</a></li>
          </ul>
        </div>

        {/* ৩য় কলাম: ফিচারসমূহ */}
        <div>
          <h3 className="text-white font-bold mb-4 relative inline-block">
            Features
            <span className="absolute bottom-[-4px] left-0 w-6 h-[2px] bg-[#FF4500]"></span>
          </h3>
          <ul className="text-xs space-y-2">
            <li><a href="#" className="hover:text-white">Job Opportunities</a></li>
            <li><a href="#" className="hover:text-white">Supervision Tracker</a></li>
            <li><a href="#" className="hover:text-white">CMS Discussions</a></li>
          </ul>
        </div>

        {/* ৪থ কলাম: অ্যাফিলিয়েশন */}
        <div>
          <h3 className="text-white font-bold mb-4 relative inline-block">
            Affiliation
            <span className="absolute bottom-[-4px] left-0 w-6 h-[2px] bg-[#FF4500]"></span>
          </h3>
          <div className="bg-slate-800 p-3 rounded text-center text-xs text-white font-semibold">
            🏫 Dept. of CSE
          </div>
        </div>

      </div>

      {/* বটম বার (কপিরাইট) */}
      <div className="bg-[#070B1E] py-4 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} <span className="text-[#FF4500]">Mentora</span>. All rights reserved.
      </div>

    </footer>
  );
}