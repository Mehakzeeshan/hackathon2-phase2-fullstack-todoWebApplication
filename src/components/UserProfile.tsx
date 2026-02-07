import React from 'react';
import { UserIcon } from 'lucide-react';
import { getUserEmail } from '@/lib/auth';

const UserProfile = () => {
  const email = getUserEmail();

  return (
    <div className="flex items-center rounded-lg bg-gray-50 p-3">
      <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-800">
        <UserIcon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-medium text-gray-900">
          {email || 'Guest User'}
        </p>
        <p className="truncate text-sm text-gray-500">
          {email ? 'Active' : 'Not signed in'}
        </p>
      </div>
    </div>
  );
};

export default UserProfile;