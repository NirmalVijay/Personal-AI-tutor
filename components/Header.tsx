
import React from 'react';

interface HeaderProps {
  studentName: string;
}

const Header: React.FC<HeaderProps> = ({ studentName }) => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md p-4 flex justify-between items-center z-10">
      <h1 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100">
        Welcome back, <span className="text-indigo-500">{studentName}</span>!
      </h1>
      <div className="flex items-center space-x-4">
         <img
            src={`https://i.pravatar.cc/150?u=${studentName}`}
            alt="User avatar"
            className="w-10 h-10 rounded-full border-2 border-indigo-500"
          />
      </div>
    </header>
  );
};

export default Header;
