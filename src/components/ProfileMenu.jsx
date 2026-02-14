import { useState, useRef, useEffect } from 'react';
import { LogOut, User, Settings } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ProfileMenu({ session }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const userEmail = session?.user?.email || '';
  const userInitial = userEmail.charAt(0).toUpperCase();

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-slate-900 font-bold hover:scale-110 transition"
      >
        {userInitial}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
          <div className="px-4 py-4 border-b border-slate-700">
            <p className="text-sm text-slate-400">Signed in as</p>
            <p className="text-white font-medium truncate">{userEmail}</p>
          </div>

          <div className="p-2 space-y-1">
            <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-300 hover:bg-slate-700/50 rounded-lg transition">
              <User className="w-4 h-4" />
              Profile Settings
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-300 hover:bg-slate-700/50 rounded-lg transition">
              <Settings className="w-4 h-4" />
              Account Settings
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
