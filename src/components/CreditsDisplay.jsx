import { Zap } from 'lucide-react';

export default function CreditsDisplay({ credits }) {
  return (
    <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/50 rounded-lg px-4 py-2">
      <Zap className="w-5 h-5 text-yellow-400" />
      <div>
        <p className="text-xs text-yellow-300 font-medium">Credits</p>
        <p className="text-lg font-bold text-yellow-400">{credits}</p>
      </div>
    </div>
  );
}
