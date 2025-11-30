// src/components/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaStar, FaHome } from 'react-icons/fa';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              DSA Progress Tracker
            </div>
          </div>
          
          <nav className="flex items-center space-x-4">
            <Link
              href="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                pathname === '/' 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FaHome />
              <span>Home</span>
            </Link>
            
            <Link
              href="/starred"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                pathname === '/starred' 
                  ? 'bg-yellow-500 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FaStar />
              <span>Starred</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
