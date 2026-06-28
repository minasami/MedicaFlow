import React, { useState } from 'react';
import { UserProfile, UserRole } from '../types';
import { GOOGLE_PROFILES } from '../data';
import { 
  Activity, 
  ShieldCheck, 
  Lock, 
  User, 
  Loader2,
  ChevronRight,
  Info,
  Globe
} from 'lucide-react';
import { Language, TRANSLATIONS } from '../locales';

interface LoginScreenProps {
  onLogin: (user: UserProfile) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function LoginScreen({ onLogin, language, onLanguageChange }: LoginScreenProps) {
  const t = TRANSLATIONS[language];
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [selectedRoleForCustom, setSelectedRoleForCustom] = useState<UserRole>('EMPLOYEE');
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [activeTab, setActiveTab] = useState<'sso' | 'custom'>('sso');

  const getRoleTranslation = (role: string) => {
    if (language === 'en') return role.replace('_', ' ');
    const rolesMap: Record<string, string> = {
      'EMPLOYEE': 'موظف (المستفيد الرئيسي)',
      'REVIEWER': 'مُراجع طبي',
      'PHARMACY_ADMIN': 'مسؤول صيدلاني',
      'PREP_MANAGER': 'مدير تحضير وتغليف الشحنات',
      'COMPANY_COORDINATOR': 'منسق تسليم الشحنات',
      'DATA_ENTRY': 'موظف إدخال البيانات',
      'PLATFORM_ADMIN': 'مسؤول المنصة العام'
    };
    return rolesMap[role] || role;
  };

  const handleProfileSelect = (profile: UserProfile) => {
    setIsAuthenticating(true);
    setTimeout(() => {
      onLogin(profile);
      setIsAuthenticating(false);
      setShowGoogleModal(false);
    }, 1000); // realistic authentication delay
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customEmail.trim()) return;

    setIsAuthenticating(true);
    setTimeout(() => {
      const mockProfile: UserProfile = {
        id: `custom-${Date.now()}`,
        name: customName.trim(),
        email: customEmail.trim(),
        role: selectedRoleForCustom,
        avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(customName)}`,
        department: selectedRoleForCustom === 'EMPLOYEE' ? 'Operations' : undefined,
        employeeId: selectedRoleForCustom === 'EMPLOYEE' ? `EMP-${Math.floor(1000 + Math.random() * 9000)}` : undefined
      };
      onLogin(mockProfile);
      setIsAuthenticating(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between relative overflow-hidden" id="login-container-root">
      {/* Decorative subtle neon meshes */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {// Absolute Loading Overlay
        isAuthenticating && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs z-50 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="h-10 w-10 text-teal-400 animate-spin" />
            <p className="text-sm font-semibold tracking-wide text-teal-300">Authenticating via Google Cloud identity...</p>
            <p className="text-xs text-slate-500">Retrieving tokens and configuring workspace roles...</p>
          </div>
        )
      }
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
          <div className="p-2 bg-teal-500/20 text-teal-400 rounded-xl border border-teal-500/30 font-sans">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5 rtl:gap-row-reverse">
              {language === 'ar' ? 'ميديكا فلو' : 'MedicaFlow'} <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/30 font-mono">v1.2</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium">{t.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onLanguageChange(language === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 text-xs text-teal-300 font-bold bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 px-3 py-1.5 rounded-lg active:scale-95 transition-all cursor-pointer font-sans"
          >
            <Globe className="h-3.5 w-3.5 text-teal-400" />
            <span>{language === 'en' ? 'العربية' : 'English'}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 bg-slate-800/50 border border-slate-700 px-3 py-1.5 rounded-lg">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>{t.fipsCompliance}</span>
          </div>
        </div>
      </header>

      {/* Main Form Box */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 relative z-10 my-8">
        <div className="w-full max-w-md bg-slate-950 border border-slate-800/80 rounded-3xl shadow-2xl overflow-hidden">
          
          {/* Top Banner explaining Multi-Role */}
          <div className="px-6 pt-8 pb-5 text-center bg-linear-to-b from-slate-900 to-slate-950 border-b border-slate-800/40">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">{t.systemPortal}</h2>
            <p className="text-slate-400 text-xs mt-1.5 max-w-xs mx-auto leading-relaxed">
              {t.portalIntro}
            </p>
          </div>

          <div className="p-6">
            {/* Tabs */}
            <div className="flex bg-slate-900 p-1 rounded-xl mb-6 border border-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab('sso')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'sso' 
                    ? 'bg-slate-800 text-teal-400 shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.ssoDemo}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('custom')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'custom' 
                    ? 'bg-slate-800 text-teal-400 shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.customProfile}
              </button>
            </div>

            {/* TAB SOURCE 1: Google SSO */}
            {activeTab === 'sso' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                
                {/* Standard Google Sign-In Button */}
                <button
                  type="button"
                  onClick={() => setShowGoogleModal(true)}
                  className="w-full py-4.5 px-4 bg-white hover:bg-slate-100 text-slate-900 text-sm font-bold rounded-2xl flex items-center justify-center gap-3 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all pointer-events-auto cursor-pointer border border-slate-200"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5.04c1.7 0 3.23.58 4.43 1.73l3.3-3.3C17.75 1.58 15.02 1 12 1 7.35 1 3.4 3.65 1.48 7.55l3.86 3C6.26 7.42 8.9 5.04 12 5.04z" />
                    <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.47h6.44c-.28 1.47-1.11 2.72-2.36 3.56l3.66 2.84c2.14-1.97 3.38-4.88 3.38-8.51z" />
                    <path fill="#FBBC05" d="M5.34 10.55C5.1 9.81 4.96 9.03 4.96 8.22c0-.81.14-1.59.38-2.33L1.48 2.89C.54 4.77 0 6.89 0 9.11c0 2.22.54 4.34 1.48 6.22l3.86-3z" />
                    <path fill="#34A853" d="M12 23c3.24 0 5.95-1.07 7.93-2.91l-3.66-2.84c-1.01.68-2.31 1.09-4.27 1.09-3.1 0-5.74-2.38-6.68-5.51l-3.86 3C3.4 20.35 7.35 23 12 23y" />
                  </svg>
                  <span className="tracking-wide">{t.signInGoogle}</span>
                </button>

                {/* Prompt Card */}
                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-2xl space-y-3 text-start">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-300">
                    <Info className="h-4 w-4 text-teal-400 shrink-0" />
                    <span>{t.exploreUserStories}</span>
                  </div>
                  <ul className="text-[11px] text-slate-400 space-y-2 list-disc list-inside leading-relaxed pl-1 pr-1">
                    <li>{t.exploreGuide1}</li>
                    <li>{t.exploreGuide2}</li>
                    <li>{t.exploreGuide3}</li>
                    <li>{t.exploreGuide4}</li>
                  </ul>
                </div>

                {/* Quick Shortcuts Grid (directly triggers role logins for fast testing) */}
                <div>
                  <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-3.5 text-center">
                    {t.simulateRole}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {GOOGLE_PROFILES.slice(0, 6).map((p) => (
                      <button
                        key={p.role}
                        type="button"
                        onClick={() => handleProfileSelect(p)}
                        className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-teal-500/30 rounded-xl text-start transition-all text-xs flex justify-between items-center group cursor-pointer"
                      >
                        <div className="truncate pr-1 pl-1">
                          <span className="block font-bold text-slate-200 group-hover:text-teal-300 transition-colors truncate">
                            {language === 'ar' ? p.name.split(' ')[0] : p.name.split(' ')[1] || p.name}
                          </span>
                          <span className="text-[9px] text-slate-500 font-medium tracking-wide font-mono block truncate">
                            {getRoleTranslation(p.role)}
                          </span>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-600 group-hover:text-teal-400 transition-colors shrink-0 rtl:rotate-180" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleProfileSelect(GOOGLE_PROFILES[6])}
                      className="col-span-2 p-2.5 bg-teal-950/20 hover:bg-teal-950/40 border border-teal-900/40 hover:border-teal-500/50 rounded-xl text-start transition-all text-xs flex justify-between items-center group cursor-pointer"
                    >
                      <div>
                        <span className="block font-bold text-teal-300 truncate">
                          {GOOGLE_PROFILES[6].name} ({t.standardEmployee})
                        </span>
                        <span className="text-[9px] text-teal-500 font-medium tracking-wide block">
                          {t.employeeScope}
                        </span>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-teal-400 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-all shrink-0 rtl:rotate-180" />
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* TAB SOURCE 2: Custom Sandbox Profile */}
            {activeTab === 'custom' && (
              <form onSubmit={handleCustomSubmit} className="space-y-4 text-start animate-in fade-in duration-200">
                <div className="space-y-1.5">
                  <label htmlFor="custom-login-name" className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    {t.fullName}
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 rtl:right-0 rtl:left-auto rtl:pr-3">
                      <User className="h-4 w-4" />
                    </span>
                    <input
                      id="custom-login-name"
                      type="text"
                      required
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder={language === 'ar' ? 'مثال: رانيا الأحمد' : 'e.g. Rachel Adams'}
                      className="block w-full pl-9 pr-3 rtl:pr-9 rtl:pl-3 py-2.5 text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="custom-login-email" className="block text-[10px] uppercase font-bold tracking-wider text-slate-450">
                    {t.emailAddress}
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 rtl:right-0 rtl:left-auto rtl:pr-3">
                      <Lock className="h-4 w-4" />
                    </span>
                    <input
                      id="custom-login-email"
                      type="email"
                      required
                      value={customEmail}
                      onChange={(e) => setCustomEmail(e.target.value)}
                      placeholder="e.g. r.adams@healthcare.com"
                      className="block w-full pl-9 pr-3 rtl:pr-9 rtl:pl-3 py-2.5 text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="custom-login-role" className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    {t.assignedRole}
                  </label>
                  <select
                    id="custom-login-role"
                    value={selectedRoleForCustom}
                    onChange={(e) => setSelectedRoleForCustom(e.target.value as UserRole)}
                    className="block w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden focus:border-teal-500 transition-all cursor-pointer font-sans"
                  >
                    <option value="EMPLOYEE">👩‍💻 {getRoleTranslation('EMPLOYEE')}</option>
                    <option value="REVIEWER">🩺 {getRoleTranslation('REVIEWER')}</option>
                    <option value="PHARMACY_ADMIN">💊 {getRoleTranslation('PHARMACY_ADMIN')}</option>
                    <option value="PREP_MANAGER">📦 {getRoleTranslation('PREP_MANAGER')}</option>
                    <option value="COMPANY_COORDINATOR">🚚 {getRoleTranslation('COMPANY_COORDINATOR')}</option>
                    <option value="DATA_ENTRY">⌨️ {getRoleTranslation('DATA_ENTRY')}</option>
                    <option value="PLATFORM_ADMIN">🛠️ {getRoleTranslation('PLATFORM_ADMIN')}</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={!customName.trim() || !customEmail.trim()}
                  className="w-full py-3 bg-teal-600 hover:bg-teal-500 disabled:opacity-40 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm mt-2 font-sans"
                >
                  {t.generateIdentity}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Styled Authentic Choice Panel Modal */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Header Google Accounts dialog */}
            <div className="px-6 pt-6 pb-4 flex flex-col items-center border-b border-slate-100">
              <svg className="h-6 w-6 mb-2.5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <h3 className="font-bold text-slate-800 text-sm">{t.chooseAccount}</h3>
              <p className="text-[11px] text-slate-500 font-medium">{t.continueTo} <span className="font-semibold text-teal-600">{language === 'ar' ? 'ميديكا فلو' : 'MedicaFlow Sync'}</span></p>
            </div>

            {/* List list of roles accounts */}
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
              {GOOGLE_PROFILES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleProfileSelect(p)}
                  className="w-full text-start px-5 py-3.5 hover:bg-slate-50 flex items-center gap-3 transition-colors text-xs cursor-pointer group"
                >
                  <img
                    src={p.avatarUrl}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full border border-slate-200 pointer-events-none"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 text-xs sm:text-sm group-hover:text-teal-600 transition-colors">
                        {p.name}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded border border-teal-100 font-mono shrink-0">
                        {getRoleTranslation(p.role)}
                      </span>
                    </div>
                    <span className="block text-[11px] text-slate-500 truncate mt-0.5">{p.email}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Cancel footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
              <button
                type="button"
                onClick={() => setShowGoogleModal(false)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 rounded px-4 py-2 hover:bg-slate-200/60 transition-all cursor-pointer font-sans"
              >
                {t.cancelSignIn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer copyright and compliance info */}
      <footer className="w-full text-center py-6 border-t border-slate-800/50 text-[10px] text-slate-500 z-10 bg-slate-950/60 leading-relaxed max-w-7xl mx-auto px-6 font-sans">
        <p>{t.copyright}</p>
      </footer>
    </div>
  );
}
