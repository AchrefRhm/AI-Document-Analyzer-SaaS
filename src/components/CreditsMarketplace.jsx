import { Zap, Check } from 'lucide-react';
import { useState } from 'react';

const CREDIT_PACKAGES = [
  {
    id: 'starter',
    name: 'Starter Pack',
    credits: 50,
    price: 4.99,
    popular: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    credits: 200,
    price: 16.99,
    popular: true,
    bonus: 50,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    credits: 1000,
    price: 79.99,
    popular: false,
    bonus: 200,
  },
];

export default function CreditsMarketplace({ onClose }) {
  const [purchasing, setPurchasing] = useState(null);

  const handlePurchase = async (packageId) => {
    setPurchasing(packageId);
    // Simulate payment processing
    setTimeout(() => {
      setPurchasing(null);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-2xl border border-slate-700/50 max-w-4xl w-full p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Buy Credits</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CREDIT_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-xl p-6 border transition transform hover:scale-105 ${
                pkg.popular
                  ? 'border-blue-500 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 ring-2 ring-blue-500'
                  : 'border-slate-700/50 bg-slate-800/50 hover:border-slate-500'
              }`}
            >
              {pkg.popular && (
                <div className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>

              <div className="mb-4">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    {pkg.credits}
                  </span>
                  <span className="text-slate-400">credits</span>
                </div>
                {pkg.bonus && (
                  <p className="text-sm text-green-400">
                    + {pkg.bonus} bonus credits
                  </p>
                )}
              </div>

              <div className="border-t border-slate-700/50 pt-4 mb-4">
                <p className="text-2xl font-bold text-white">
                  ${pkg.price}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  ${(pkg.price / pkg.credits).toFixed(2)}/credit
                </p>
              </div>

              <button
                onClick={() => handlePurchase(pkg.id)}
                disabled={purchasing === pkg.id}
                className={`w-full py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                } disabled:opacity-50`}
              >
                {purchasing === pkg.id ? (
                  <>
                    <div className="w-4 h-4 border-2 border-transparent border-t-white rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Purchase
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
          <h4 className="font-semibold text-white mb-3">Why buy credits?</h4>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-400" />
              Process unlimited documents
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-400" />
              Advanced AI analysis features
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-400" />
              Priority processing queue
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-400" />
              Bonus credits on every purchase
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
