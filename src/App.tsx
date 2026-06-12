/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {useState} from 'react';
import {privacyPolicy, termsAndConditions, accountDeletion} from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'account'>('privacy');

  const content = activeTab === 'privacy' ? privacyPolicy : activeTab === 'terms' ? termsAndConditions : accountDeletion;

  return (
    <div className="min-h-screen bg-black text-white font-outfit p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">REWIRO</h1>
        </header>

        <div className="flex bg-white/5 p-1 rounded-xl mb-6 w-full md:w-fit overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap flex-1 md:flex-none ${
              activeTab === 'privacy' ? 'bg-white/10 text-white' : 'text-[#C0C4CC] hover:text-white'
            }`}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => setActiveTab('terms')}
            className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap flex-1 md:flex-none ${
              activeTab === 'terms' ? 'bg-white/10 text-white' : 'text-[#C0C4CC] hover:text-white'
            }`}
          >
            Terms & Conditions
          </button>
          <button
            onClick={() => setActiveTab('account')}
            className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap flex-1 md:flex-none ${
              activeTab === 'account' ? 'bg-white/10 text-white' : 'text-[#C0C4CC] hover:text-white'
            }`}
          >
            Account Deletion
          </button>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-6">{content.title}</h2>
          <div className="space-y-6">
            {content.sections.map((section, index) => (
              <div key={index}>
                <h3 className="text-base sm:text-lg font-semibold mb-2">{section.title}</h3>
                <p className="text-[#C0C4CC] leading-relaxed text-sm sm:text-base">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
