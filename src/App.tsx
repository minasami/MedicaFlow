import { useState, useEffect } from 'react';
import { UserProfile, MedicationRequest, MedicationStatus, ActivityLog, MockEmail } from './types';
import { INITIAL_REQUESTS, INITIAL_LOGS } from './data';
import LoginScreen from './components/LoginScreen';
import RoleWorkspace from './components/RoleWorkspace';
import { Language } from './locales';
import { generateMockEmail } from './services/mockEmailService';
import { Mail, X, Check, Eye, Send } from 'lucide-react';

export default function App() {
  // Language State
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('medicaflow_language');
    return (saved === 'ar' ? 'ar' : 'en') as Language;
  });

  // Dynamic direction configuration on the DOM
  useEffect(() => {
    localStorage.setItem('medicaflow_language', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Add custom premium font depending on language
    if (language === 'ar') {
      document.body.style.fontFamily = "'Cairo', 'Inter', system-ui, sans-serif";
    } else {
      document.body.style.fontFamily = "'Inter', system-ui, sans-serif";
    }
  }, [language]);

  // Authentication State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('medicaflow_current_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse current user', e);
      }
    }
    return null;
  });

  // Medication Requests Database State
  const [requests, setRequests] = useState<MedicationRequest[]>(() => {
    const saved = localStorage.getItem('medicaflow_requests_db');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse localStorage requests DB', e);
      }
    }
    return INITIAL_REQUESTS;
  });

  // Platform Audit Logs State
  const [logs, setLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('medicaflow_audit_logs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse local audit logs', e);
      }
    }
    return INITIAL_LOGS;
  });

  // Mock Simulated Emails database state
  const [emails, setEmails] = useState<MockEmail[]>(() => {
    const saved = localStorage.getItem('medicaflow_mock_emails');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        console.error('Failed to parse mock emails DB', e);
      }
    }
    return [];
  });

  // Current active live notification toast
  const [activeToast, setActiveToast] = useState<MockEmail | null>(null);

  // Email inspected in HTML modal overlay
  const [viewingEmailInModal, setViewingEmailInModal] = useState<MockEmail | null>(null);

  // Sync mock emails to localStorage
  useEffect(() => {
    localStorage.setItem('medicaflow_mock_emails', JSON.stringify(emails));
  }, [emails]);

  // Clean active toast automatically after 7 seconds
  useEffect(() => {
    if (activeToast) {
      const t = setTimeout(() => {
        setActiveToast(null);
      }, 7500);
      return () => clearTimeout(t);
    }
  }, [activeToast]);

  // Sync current user context
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('medicaflow_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('medicaflow_current_user');
    }
  }, [currentUser]);

  // Sync requests DB to local storage reactively
  useEffect(() => {
    localStorage.setItem('medicaflow_requests_db', JSON.stringify(requests));
  }, [requests]);

  // Sync audit logs database to local storage
  useEffect(() => {
    localStorage.setItem('medicaflow_audit_logs', JSON.stringify(logs));
  }, [logs]);

  // Action: Add fresh request to pipeline
  const handleAddRequest = (newReq: MedicationRequest) => {
    setRequests((prev) => [newReq, ...prev]);
  };

  // Action: Update status of specific request
  const handleUpdateStatus = (id: string, nextStatus: MedicationStatus, notes?: string) => {
    let firedEmail: MockEmail | null = null;
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id === id) {
          if (req.status !== nextStatus) {
            firedEmail = generateMockEmail(req, nextStatus, notes);
          }
          return {
            ...req,
            status: nextStatus,
            notes: notes !== undefined ? notes : req.notes
          };
        }
        return req;
      })
    );

    if (firedEmail) {
      const emailObj = firedEmail as MockEmail;
      setEmails((prev) => [emailObj, ...prev]);
      setActiveToast(emailObj);
      console.log(`[SMTP SIMULATOR] Dispatch notification sent to ${emailObj.recipientEmail}. Subject: ${emailObj.subject}`);
    }
  };

  // Action: Delete request (Withdrawal or Purging)
  const handleDeleteRequest = (id: string) => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
  };

  // Action: Add audit log
  const handleAddLog = (newLog: ActivityLog) => {
    setLogs((prev) => [newLog, ...prev]);
  };

  // Action: Log out
  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Render Core layout
  if (!currentUser) {
    return <LoginScreen onLogin={setCurrentUser} language={language} onLanguageChange={setLanguage} />;
  }

  return (
    <>
      <RoleWorkspace
        user={currentUser}
        requests={requests}
        onAddRequest={handleAddRequest}
        onUpdateStatus={handleUpdateStatus}
        onDeleteRequest={handleDeleteRequest}
        onLogout={handleLogout}
        logs={logs}
        onAddLog={handleAddLog}
        language={language}
        onLanguageChange={setLanguage}
        emails={emails}
        onClearEmails={() => setEmails([])}
        onViewEmailInModal={setViewingEmailInModal}
      />

      {/* FLOATING LIVE EMAIL NOTIFICATION MOCK SMTP TOAST */}
      {activeToast && (
        <div 
          id="mock-smtp-toast"
          className="fixed bottom-6 right-6 z-50 max-w-md w-11/12 sm:w-96 bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl p-4 flex flex-col gap-2.5 animate-in slide-in-from-bottom-8 duration-300 font-sans"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-amber-500/15 text-amber-400 flex items-center justify-center animate-pulse border border-amber-500/20">
                <Send className="h-4 w-4" />
              </div>
              <div className="text-start">
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider font-mono">Mock SMTP Mailer</span>
                <h4 className="text-xs font-bold text-slate-100">{language === 'ar' ? 'تم إرسال إشعار بريد إلكتروني' : 'Employee Notification Dispatched'}</h4>
              </div>
            </div>
            <button 
              onClick={() => setActiveToast(null)}
              className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="bg-slate-950/60 rounded-lg p-2.5 border border-slate-850 text-left text-xs space-y-1">
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>TO: &lt;{activeToast.recipientEmail}&gt;</span>
              <span className="text-emerald-400">✔ DELIVERED</span>
            </div>
            <div className="font-bold text-slate-200 truncate">{activeToast.subject}</div>
            <div className="text-[10px] text-slate-450 truncate">
              {language === 'ar' ? 'البوابة الطبية الآلية: تغيرت حالة الملف العلاجي الخاص بك.' : 'The automatic medical pipeline has updated your benefit file status.'}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              onClick={() => {
                setViewingEmailInModal(activeToast);
                setActiveToast(null);
              }}
              className="text-[10px] bg-amber-500 hover:bg-amber-450 hover:text-black text-slate-900 font-black px-3 py-1.5 rounded-lg active:scale-95 transition-all flex items-center gap-1 cursor-pointer font-sans"
            >
              <Eye className="h-3 w-3" />
              <span>{language === 'ar' ? 'معاينة البريد الكامل' : 'Open Styled Mailer'}</span>
            </button>
            <button
              onClick={() => setActiveToast(null)}
              className="text-[10px] text-slate-400 hover:text-white font-medium hover:bg-slate-800 px-2 py-1.5 rounded-md cursor-pointer"
            >
              {language === 'ar' ? 'تجاهل' : 'Dismiss'}
            </button>
          </div>
        </div>
      )}

      {/* ENTERPRISE AUTOMATED EMAIL EMBEDDED MODAL CLIENT */}
      {viewingEmailInModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto font-sans">
          <div 
            id="mock-email-modal"
            className="bg-white text-slate-800 rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]"
          >
            {/* Header Title bar representing an Outlook/macOS Email Reader */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-850">
              <div className="flex items-center gap-2.5 text-start">
                <div className="p-2 bg-amber-500 rounded-xl text-slate-950 font-bold shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                    {language === 'ar' ? 'معاينة البريد الإلكتروني المحاكي للموظف' : 'Simulated Corporate SMTP Dispatch Viewer'}
                    <span className="text-[9px] bg-slate-800 text-teal-400 font-mono px-1.5 py-0.5 rounded border border-slate-750">
                      SECURE SMTP
                    </span>
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    {language === 'ar' ? 'تخطيط علبة الصادر الآلي لنظام فوائد الأدوية' : 'Automated Outbox Layout for Enterprise Benefits Compliance'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setViewingEmailInModal(null)}
                className="p-1.5 hover:bg-slate-805 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Simulated Email Envelope parameters bar */}
            <div className="bg-slate-50 border-b border-slate-200 p-4 text-xs font-medium text-slate-600 grid grid-cols-1 md:grid-cols-2 gap-2 text-start">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block">From:</span>
                <span className="text-slate-850 font-bold">MedicaFlow Automated Dispatcher &lt;no-reply@medicaflow-benefits.com&gt;</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block">To:</span>
                <span className="text-teal-800 font-bold">&lt;{viewingEmailInModal.recipientEmail}&gt;</span>
              </div>
              <div className="md:col-span-2 pt-1 border-t border-dashed border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block">Subject:</span>
                <strong className="text-slate-900 text-xs sm:text-sm">{viewingEmailInModal.subject}</strong>
              </div>
              <div className="md:col-span-2 flex items-center justify-between text-[10px] text-slate-450 mt-1">
                <span>Date: {new Date(viewingEmailInModal.timestamp).toLocaleString()}</span>
                <span className="font-mono text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded font-bold">STATUS: SMTP_SUCCESS_HANDSHAKE_DELIVERED</span>
              </div>
            </div>

            {/* Stylized mock Email Body Layout */}
            <div className="p-6 bg-slate-100 text-slate-800 overflow-y-auto flex-grow select-text leading-relaxed">
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 max-w-2xl mx-auto space-y-6">
                
                {/* Header corporate branding logo inside simulated email body */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-lg bg-teal-600 text-white flex items-center justify-center font-black text-xs font-mono">
                      MF
                    </div>
                    <span className="font-sans font-black text-sm tracking-tight text-slate-900">MedicaFlow Sync</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">AUTOMATED BULLETIN</span>
                </div>

                {/* Email Body divided into English and Arabic tabs so reviewers can inspect translations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-100 rtl:divide-x-reverse text-start">
                  
                  {/* English version of simulated HTML email template */}
                  <div className="space-y-4 pr-1">
                    <div className="text-[10px] font-black uppercase text-slate-400 bg-slate-100 tracking-wider px-2 py-0.5 rounded max-w-fit font-mono">English Email Core</div>
                    <div className="text-[13px] font-sans text-slate-755 whitespace-pre-wrap font-medium leading-relaxed">
                      {viewingEmailInModal.bodyEn}
                    </div>
                  </div>

                  {/* Arabic version of simulated HTML email template */}
                  <div className="space-y-4 pt-6 md:pt-0 md:pl-6 text-right" dir="rtl">
                    <div className="text-[10px] font-black uppercase text-slate-400 bg-slate-105 tracking-wider px-2 py-0.5 rounded max-w-fit font-mono mr-auto">البريد الإلكتروني المترجم</div>
                    <div className="text-[13px] font-sans text-slate-755 whitespace-pre-wrap font-medium leading-relaxed">
                      {viewingEmailInModal.bodyAr}
                    </div>
                  </div>

                </div>

                {/* Simulated signature footer badge */}
                <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between text-[10px] text-slate-400 gap-2">
                  <span>© 2026 MedicaFlow, Inc. - Protected Medical Information</span>
                  <div className="flex items-center gap-1 text-teal-700">
                    <Check className="h-3.5 w-3.5" />
                    <span>Cryptographically certified email integrity</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom panel actions inside modal */}
            <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-end gap-3 shrink-0">
              <span className="text-[10px] text-slate-405 font-mono hidden sm:inline">SMTP Packet Ref: {viewingEmailInModal.id}</span>
              <button
                onClick={() => setViewingEmailInModal(null)}
                className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {language === 'ar' ? 'إغلاق المعاينة' : 'Acknowledge & Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
