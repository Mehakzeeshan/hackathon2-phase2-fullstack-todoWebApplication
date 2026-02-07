import React from 'react';
import Link from 'next/link';
import { UserIcon, HomeIcon, CalendarIcon, ChartBarIcon } from 'lucide-react';
import UserProfile from './UserProfile';

const Sidebar = () => {
  return (
    <aside className="hidden w-64 flex-shrink-0 border-r border-gray-200 bg-white p-4 shadow md:block">
      <div className="flex flex-col">
        <div className="mb-8 mt-2">
          <h1 className="text-xl font-bold text-gray-800">Todo Dashboard</h1>
        </div>

        <nav className="flex-1">
          <ul className="space-y-1">
            <li>
              <Link href="/dashboard" className="flex items-center rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-100">
                <HomeIcon className="mr-3 h-5 w-5" />
                <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-100">
                <CalendarIcon className="mr-3 h-5 w-5" />
                <span>Calendar</span>
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-100">
                <ChartBarIcon className="mr-3 h-5 w-5" />
                <span>Analytics</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className="mt-auto pt-4">
          <UserProfile />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;