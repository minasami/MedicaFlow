import React, { useState, useMemo } from 'react';
import { 
  UserProfile, 
  MedicationRequest, 
  MedicationStatus, 
  ActivityLog,
  MockEmail
} from '../types';
import { POPULAR_MEDICATIONS } from '../data';
import { 
  Activity, 
  User, 
  Clock, 
  Plus, 
  Search, 
  FileText, 
  Check, 
  Truck, 
  Clipboard, 
  Package, 
  Upload, 
  ShieldAlert, 
  X,
  FileCheck,
  CheckCircle,
  Settings,
  HelpCircle,
  Building,
  HeartPulse,
  Download,
  Globe,
  Copy,
  Trash2,
  Mail,
  Eye,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language } from '../locales';
import DashboardSummary from './DashboardSummary';
import RequestTimeline from './RequestTimeline';
import StatsCards from './StatsCards';

interface RoleWorkspaceProps {
  user: UserProfile;
  requests: MedicationRequest[];
  onAddRequest: (req: MedicationRequest) => void;
  onUpdateStatus: (id: string, status: MedicationStatus, notes?: string) => void;
  onDeleteRequest: (id: string) => void;
  onLogout: () => void;
  logs: ActivityLog[];
  onAddLog: (log: ActivityLog) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  emails?: MockEmail[];
  onClearEmails?: () => void;
  onViewEmailInModal?: (email: MockEmail) => void;
}

export default function RoleWorkspace({
  user,
  requests,
  onAddRequest,
  onUpdateStatus,
  onDeleteRequest,
  onLogout,
  logs,
  onAddLog,
  language,
  onLanguageChange,
  emails = [],
  onClearEmails,
  onViewEmailInModal
}: RoleWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<'workspace' | 'all-logs'>('workspace');

  const addAuditLog = (requestId: string, action: string, details: string) => {
    const newLog: ActivityLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      requestId,
      action,
      actorName: user.name,
      actorRole: user.role,
      timestamp: new Date().toISOString(),
      details
    };
    onAddLog(newLog);
  };

  const getRoleTranslation = (role: string) => {
    if (language === 'en') return role.replace('_', ' ');
    const rolesMap: Record<string, string> = {
      'EMPLOYEE': 'موظف',
      'REVIEWER': 'مُراجع طبي',
      'PHARMACY_ADMIN': 'مسؤول صيدلاني',
      'PREP_MANAGER': 'مدير تحضير وتغليف الشحنات',
      'COMPANY_COORDINATOR': 'منسق تسليم الشحنات',
      'DATA_ENTRY': 'موظف إدخال البيانات',
      'PLATFORM_ADMIN': 'مسؤول المنصة العام'
    };
    return rolesMap[role] || role;
  };

  return (
    <div className="min-h-screen bg-[#EAEDED] flex flex-col justify-between" id="role-workspace-root">
      
      {/* Top Banner Navigation Shell - Styled like Amazon Header */}
      <header className="bg-[#131921] text-white shadow-md sticky top-0 z-40 border-b border-[#232f3e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="p-2 bg-[#febd69]/10 text-[#febd69] rounded-lg border border-[#febd69]/20">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2 rtl:gap-row-reverse">
                {language === 'ar' ? 'بوابة ميديكا فلو الطبية' : 'MedicaFlow Hub'}
                <span className="text-[10px] bg-[#37475a] text-[#febd69] font-bold px-2 py-0.5 rounded border border-slate-600">
                  {language === 'ar' ? 'خدمة ميسّرة' : 'Simplified App Style'}
                </span>
              </h1>
              <p className="text-[10px] text-slate-350 font-medium">{language === 'ar' ? 'البوابة الذكية لطلب وتتبع الأدوية ومستلزمات العافية للموظفين' : 'Quick orders, simplified triage, & direct prescription logistics'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            {/* Globe language switch */}
            <button
              type="button"
              onClick={() => onLanguageChange(language === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 text-xs text-[#febd69] font-bold bg-[#232f3e] hover:bg-[#37475a] border border-[#37475a] px-3 py-1.5 rounded-md active:scale-95 transition-all cursor-pointer font-sans"
            >
              <Globe className="h-3.5 w-3.5 text-[#febd69]" />
              <span className="hidden md:inline">{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* Logged in User Profile Info Card */}
            <div className="flex items-center space-x-2 rtl:space-x-reverse bg-[#232f3e] px-2.5 py-1 rounded-md border border-[#37475a]">
              <img
                src={user.avatarUrl}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="h-7 w-7 rounded-full border border-[#febd69]/50 object-cover"
              />
              <div className="hidden sm:block text-left rtl:text-right">
                <span className="block text-xs font-bold text-white leading-tight">{user.name}</span>
                <span className="block text-[8px] font-extrabold text-[#febd69] uppercase tracking-wider font-mono">
                  {getRoleTranslation(user.role)}
                </span>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="px-2.5 py-1.5 bg-[#37475a] hover:bg-rose-950 text-slate-250 hover:text-rose-100 text-xs font-semibold rounded-md transition-all border border-[#232f3e] cursor-pointer"
            >
              {language === 'ar' ? 'خروج' : 'Sign Out'}
            </button>
          </div>
        </div>

        {/* Workspace Segment selector styled like Amazon categories bar */}
        <div className="bg-[#232f3e] border-t border-[#131921] px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex space-x-5 rtl:space-x-reverse text-xs font-semibold">
            <button
              onClick={() => setActiveTab('workspace')}
              className={`py-2 px-1 border-b-2 transition-all cursor-pointer ${
                activeTab === 'workspace' 
                  ? 'border-[#ff9900] text-[#ff9900] font-black' 
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              {language === 'ar' ? `مساحة العمل الخاصة بي (${getRoleTranslation(user.role)})` : `My Role Workspace (${user.role.replace('_', ' ')})`}
            </button>
            <button
              onClick={() => setActiveTab('all-logs')}
              className={`py-2 px-1 border-b-2 transition-all cursor-pointer ${
                activeTab === 'all-logs' 
                  ? 'border-[#ff9900] text-[#ff9900] font-black' 
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              {language === 'ar' ? `سجل المراجعة والتدقيق العام (${logs.length})` : `Central Verification Logs (${logs.length})`}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Body */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="role-workspace-content-body">
        {activeTab === 'workspace' ? (
          <div className="space-y-8">
            {/* At-a-Glance Platform Summary Cards */}
            <StatsCards requests={requests} language={language} />

            {/* Dashboard Summary Chart Widget */}
            <DashboardSummary requests={requests} language={language} />
            {user.role === 'PLATFORM_ADMIN' && (
              <PlatformAdminView 
                requests={requests} 
                onDelete={onDeleteRequest} 
                onUpdateStatus={(id, status, notes) => {
                  onUpdateStatus(id, status, notes);
                  addAuditLog(id, 'ADMIN_FORCE_STATUS', `Status forced to ${status} by Platform Admin`);
                }}
                onAddLog={onAddLog}
                user={user}
                language={language}
                logs={logs}
              />
            )}
            {user.role === 'REVIEWER' && (
              <ReviewerView 
                requests={requests}
                onUpdateStatus={(id, status, notes) => {
                  onUpdateStatus(id, status, notes);
                  addAuditLog(id, status === 'approved_by_reviewer' ? 'APPROVE_CLINCAL' : 'REJECT_CLINICAL', `Reviewed by Dr. ${user.name}. Notes: ${notes || 'None'}`);
                }}
                language={language}
                logs={logs}
              />
            )}
            {user.role === 'DATA_ENTRY' && (
              <DataEntryView 
                onAddRequest={(req) => {
                  onAddRequest(req);
                  addAuditLog(req.id, 'DATA_ENTRY_UPLOAD', `Operator manually registered request of ${req.medicationName} for ${req.employeeName}`);
                }}
                language={language}
              />
            )}
            {user.role === 'PREP_MANAGER' && (
              <PrepManagerView 
                requests={requests}
                onUpdateStatus={(id, status, notes) => {
                  onUpdateStatus(id, status, notes);
                  addAuditLog(id, 'PREPARE_MEDICATION', `Packed & ready for ground shipping. Notes: ${notes || 'None'}`);
                }}
                language={language}
              />
            )}
            {user.role === 'COMPANY_COORDINATOR' && (
              <CompanyCoordinatorView 
                requests={requests}
                onUpdateStatus={(id, status, notes) => {
                  onUpdateStatus(id, status, notes);
                  const actionLabel = status === 'received_by_coordinator' ? 'GROUND_RECEIVE' : 'HANDOVER_COMPLETE';
                  addAuditLog(id, actionLabel, `On-ground staff processed status: ${status}.`);
                }}
                language={language}
              />
            )}
            {user.role === 'PHARMACY_ADMIN' && (
              <PharmacyAdminView 
                requests={requests}
                onUpdateStatus={(id, status, notes) => {
                  onUpdateStatus(id, status, notes);
                  addAuditLog(id, 'DISPENSE_CHEMICAL', `Apothecary verified & chemical stock dispensed.`);
                }}
                language={language}
              />
            )}
            {user.role === 'EMPLOYEE' && (
              <EmployeeView 
                requests={requests.filter(r => r.submittedBy === user.name || r.employeeId === user.employeeId)}
                onAddRequest={(req) => {
                  onAddRequest(req);
                  addAuditLog(req.id, 'SUBMIT_REQUEST', `Submitted medication requested for ${req.recipientName} (${req.relationship})`);
                }}
                currentUser={user}
                onDeleteRequest={(id) => {
                  onDeleteRequest(id);
                  addAuditLog(id, 'WITHDRAW_REQUEST', `Employee voluntarily withdrew medication request`);
                }}
                language={language}
                logs={logs}
              />
            )}
          </div>
        ) : (
          <AuditTrailView 
            logs={logs} 
            language={language} 
            emails={emails}
            onClearEmails={onClearEmails}
            onViewEmailInModal={onViewEmailInModal}
          />
        )}
      </main>

      {/* Corporate Compliance Sub-footer segment */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p>MedicaFlow Central Multi-Tenant Workspace • Strictly authorized personnel access. Subject to HIPAA healthcare registry controls.</p>
        </div>
      </footer>
    </div>
  );
}

/* ========================================================================= */
/* 1. PLATFORM ADMIN WORKSPACE VIEW
/* ========================================================================= */
interface PlatformAdminViewProps {
  requests: MedicationRequest[];
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: MedicationStatus, notes?: string) => void;
  onAddLog: (log: ActivityLog) => void;
  user: UserProfile;
  language: Language;
  logs: ActivityLog[];
}

function PlatformAdminView({ requests, onDelete, onUpdateStatus, onAddLog, user, language, logs }: PlatformAdminViewProps) {
  const [requireSignature, setRequireSignature] = useState(true);
  const [urgencyOverride, setUrgencyOverride] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [datePreset, setDatePreset] = useState('all');
  const [expandedTimelineId, setExpandedTimelineId] = useState<string | null>(null);

  const departments = useMemo(() => {
    const depts = new Set(requests.map(r => r.department).filter(Boolean));
    return ['all', ...Array.from(depts)];
  }, [requests]);

  const handleDatePresetChange = (preset: string) => {
    setDatePreset(preset);
    if (preset === 'all') {
      setStartDate('');
      setEndDate('');
    } else if (preset === 'today') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      setStartDate(today.toISOString().split('T')[0]);
      setEndDate(new Date().toISOString().split('T')[0]);
    } else if (preset === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      setStartDate(weekAgo.toISOString().split('T')[0]);
      setEndDate(new Date().toISOString().split('T')[0]);
    } else if (preset === 'month') {
      const monthAgo = new Date();
      monthAgo.setDate(monthAgo.getDate() - 30);
      setStartDate(monthAgo.toISOString().split('T')[0]);
      setEndDate(new Date().toISOString().split('T')[0]);
    }
  };

  // Math stats
  const stats = useMemo(() => {
    return {
      total: requests.length,
      pending: requests.filter(r => r.status === 'pending_review').length,
      approved: requests.filter(r => r.status === 'approved_by_reviewer').length,
      dispensed: requests.filter(r => r.status === 'dispensed_by_pharmacy').length,
      prepared: requests.filter(r => r.status === 'prepared_by_prep_manager').length,
      received: requests.filter(r => r.status === 'received_by_coordinator').length,
      completed: requests.filter(r => r.status === 'completed').length,
      rejected: requests.filter(r => r.status === 'rejected_by_reviewer').length,
    };
  }, [requests]);

  const handleToggleConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 90,
      colors: ['#0d9488', '#f59e0b', '#3b82f6', '#ec4899']
    });
    
    // Log platform test event
    const testLog: ActivityLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      requestId: 'SYSTEM',
      action: 'PLATFORM_TEST_CELEBRATION',
      actorName: user.name,
      actorRole: 'PLATFORM_ADMIN',
      timestamp: new Date().toISOString(),
      details: 'Evaluated sandbox metrics canvas system. Success confetti fired.'
    };
    onAddLog(testLog);
  };

  const filteredRequests = useMemo(() => {
    return requests.filter(req => {
      // Search Box match
      const query = searchQuery.trim().toLowerCase();
      const isSearchMatch = query === '' ||
        req.employeeName.toLowerCase().includes(query) ||
        req.medicationName.toLowerCase().includes(query) ||
        req.id.toLowerCase().includes(query);

      // Dept match
      const isDeptMatch = selectedDept === 'all' ||
        req.department.toLowerCase() === selectedDept.toLowerCase();

      // Date match
      let isDateMatch = true;
      const reqTime = new Date(req.createdAt).getTime();
      if (startDate) {
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        if (reqTime < start.getTime()) {
          isDateMatch = false;
        }
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        if (reqTime > end.getTime()) {
          isDateMatch = false;
        }
      }

      return isSearchMatch && isDeptMatch && isDateMatch;
    });
  }, [requests, searchQuery, selectedDept, startDate, endDate]);

  const handleExportCSV = () => {
    if (filteredRequests.length === 0) return;

    const headers = [
      'Request ID',
      'Employee Name',
      'Employee ID',
      'Department',
      'Recipient Name',
      'Relationship',
      'Medication Name',
      'Dosage',
      'Reason',
      'Priority',
      'Status',
      'Created At',
      'Submitted By',
      'Notes'
    ];

    const escapeCsv = (str: string) => {
      if (!str) return '""';
      const escaped = str.replace(/"/g, '""');
      return `"${escaped}"`;
    };

    const rows = filteredRequests.map(req => [
      escapeCsv(req.id),
      escapeCsv(req.employeeName),
      escapeCsv(req.employeeId),
      escapeCsv(req.department),
      escapeCsv(req.recipientName),
      escapeCsv(req.relationship),
      escapeCsv(req.medicationName),
      escapeCsv(req.dosage),
      escapeCsv(req.reason),
      escapeCsv(req.priority),
      escapeCsv(req.status),
      escapeCsv(req.createdAt),
      escapeCsv(req.submittedBy),
      escapeCsv(req.notes || '')
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `medication_requests_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const metricLabels: Record<string, { label: string; color: string }> = {
    total: { label: language === 'ar' ? 'قاعدة البيانات' : 'Total Database', color: 'text-slate-800' },
    pending: { label: language === 'ar' ? 'قيد الفرز' : 'Pending Review', color: 'text-amber-500' },
    approved: { label: language === 'ar' ? 'تمت الموافقة' : 'Approved Review', color: 'text-blue-500' },
    dispensed: { label: language === 'ar' ? 'تم الصرف' : 'Pharmacy Disp', color: 'text-purple-500' },
    prepared: { label: language === 'ar' ? 'تم التغليف' : 'Prep Packaged', color: 'text-indigo-500' },
    received: { label: language === 'ar' ? 'قيد التوزيع' : 'On-Ground Coord', color: 'text-teal-500' },
    completed: { label: language === 'ar' ? 'اكتمل التسليم' : 'Done (Completed)', color: 'text-emerald-500' },
    rejected: { label: language === 'ar' ? 'مرفوض/مستبعد' : 'Rejected Logs', color: 'text-rose-500' }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {[
          { label: metricLabels.total.label, count: stats.total, color: metricLabels.total.color },
          { label: metricLabels.pending.label, count: stats.pending, color: metricLabels.pending.color },
          { label: metricLabels.approved.label, count: stats.approved, color: metricLabels.approved.color },
          { label: metricLabels.dispensed.label, count: stats.dispensed, color: metricLabels.dispensed.color },
          { label: metricLabels.prepared.label, count: stats.prepared, color: metricLabels.prepared.color },
          { label: metricLabels.received.label, count: stats.received, color: metricLabels.received.color },
          { label: metricLabels.completed.label, count: stats.completed, color: metricLabels.completed.color },
          { label: metricLabels.rejected.label, count: stats.rejected, color: metricLabels.rejected.color }
        ].map((s, idx) => (
          <div key={idx} className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 text-center shadow-xs font-sans">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{s.label}</span>
            <span className={`text-xl sm:text-2xl font-black mt-1 block ${s.color}`}>{s.count}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left SubColumn: Platform Controller Panel */}
        <div className="lg:col-span-1 space-y-6">
          
          <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 shadow-sm space-y-4 text-start font-sans">
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-teal-400" />
              <h3 className="font-bold text-base tracking-tight">{language === 'ar' ? 'صلاحيات التحكم المطور' : 'Superuser Controls'}</h3>
            </div>
            
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {language === 'ar' ? 'تعديل سياسات أمان وصرف الأدوية على مستوى المنصة محاكاة بيئية.' : 'Dynamically manipulate authorization protocols. These state toggles are reactively integrated into the sandbox application.'}
            </p>

            <hr className="border-slate-800" />

            <div className="space-y-4">
              {/* Toggle 1 */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-slate-200">{language === 'ar' ? 'فرض توقيع الطبيب السريري' : 'Enforce Physician Signature'}</span>
                  <span className="text-[10px] text-slate-500 block">{language === 'ar' ? 'يتطلب وجود توقيع فعلي من صيدلي لتسليم الطلبات' : 'Requires formal clinician sign-off references'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setRequireSignature(!requireSignature)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                    requireSignature ? 'bg-teal-500' : 'bg-slate-800'
                  }`}
                >
                  <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    requireSignature ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Toggle 2 */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-slate-200">{language === 'ar' ? 'مضاعفة أولوية السرعة للقصوى' : 'Force Extreme Peak Capacity'}</span>
                  <span className="text-[10px] text-slate-500 block">{language === 'ar' ? 'تلقائياً يتم فرز الشحنات تحت بند الخطوط العاجلة جداً' : 'Triage metrics auto-trigger urgent thresholds'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setUrgencyOverride(!urgencyOverride)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                    urgencyOverride ? 'bg-teal-500' : 'bg-slate-800'
                  }`}
                >
                  <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    urgencyOverride ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>

            <hr className="border-slate-800" />

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">{language === 'ar' ? 'إجراءات فورية سريعة' : 'Immediate Actions'}</span>
              <button
                type="button"
                onClick={handleToggleConfetti}
                className="w-full py-2 bg-gradient-to-r from-teal-500 to-sky-600 hover:from-teal-600 hover:to-sky-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors flex items-center justify-center gap-1.5"
              >
                <Activity className="h-4 w-4" />
                {language === 'ar' ? 'إطلاق تنبيه وتجربة احتفالية' : 'Trigger Test Confetti Log'}
              </button>
            </div>
          </div>

          {/* Quick Helper guidelines */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 text-start">
            <div className="flex items-center gap-2 text-slate-700 font-bold text-xs sm:text-sm">
              <HelpCircle className="h-4 w-4 text-slate-450 shrink-0" />
              <span>{language === 'ar' ? 'دليل ومطابقة أدوار المستخدمين' : 'Multi-Tenant Administrative Guide'}</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              {language === 'ar' ? (
                <>بصفتك <strong>مدير المنصة الشامل</strong>، فلديك الصلاحية الكاملة لتصفية وبحث وحذف أي سجل صرف دوائي معلق أو تاريخي. استخدم شريط تصفية الأقسام والتواريخ للنمذجة السريعة.</>
              ) : (
                <>As a <strong>Platform Admin</strong>, you possess raw root access. You may browse all records below, instantly bypass typical stage requirements, force-approve items, or purge entries. Switch to other tabs above to play through specific user stories!</>
              )}
            </p>
          </div>

        </div>

        {/* Right SubColumn: Live DB Registry List */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            {/* Search Input Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Search className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'ar' ? 'ابحث في قاعدة البيانات (الاسم، الدواء، المعرف)...' : 'Search raw database (name, medicine, ID)...'}
                  className="block w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/10 focus:border-slate-300 transition-all placeholder:text-slate-400 text-slate-800"
                />
              </div>
              <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2.5 py-1.5 rounded-lg border border-teal-100 uppercase self-center shrink-0 tracking-wider">
                {language === 'ar' ? 'محرر ومراقب السجلات الرئيسي' : 'Root Database Editor'}
              </span>
            </div>

            {/* Separator Divider */}
            <div className="border-t border-slate-100" />

            {/* Advanced Filters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Department Dropdown Selection */}
              <div className="md:col-span-4 space-y-1.5 text-start">
                <label className="block text-[10px] sm:text-[11px] font-bold text-slate-450 uppercase tracking-wider">
                  {language === 'ar' ? 'تصفية حسب القسم الإداري' : 'Filter specifically by Department'}
                </label>
                <div className="relative">
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="block w-full appearance-none px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/10 focus:border-slate-300 transition-all text-slate-700 font-medium cursor-pointer"
                  >
                    <option value="all">{language === 'ar' ? '🏢 جميع الأقسام والوحدات' : '🏢 All Departments'}</option>
                    {departments.filter(d => d !== 'all').map(dept => (
                      <option key={dept} value={dept}>• {dept}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date Presets Selector */}
              <div className="md:col-span-3 space-y-1.5 text-start">
                <label className="block text-[10px] sm:text-[11px] font-bold text-slate-450 uppercase tracking-wider">
                  {language === 'ar' ? 'تاريخ النطاق المسبق' : 'Date preset range'}
                </label>
                <select
                  value={datePreset}
                  onChange={(e) => handleDatePresetChange(e.target.value)}
                  className="block w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/10 focus:border-slate-300 transition-all text-slate-700 font-medium cursor-pointer"
                >
                  <option value="all">{language === 'ar' ? '📅 جميع الأوقات والسجلات' : '📅 All Time (Any Date)'}</option>
                  <option value="today">{language === 'ar' ? 'اليوم (الملفات الحديثة)' : 'Today (Created Today)'}</option>
                  <option value="week">{language === 'ar' ? 'آخر 7 أيام' : 'Past 7 Days'}</option>
                  <option value="month">{language === 'ar' ? 'آخر 30 يوماً' : 'Past 30 Days'}</option>
                  <option value="custom">{language === 'ar' ? 'نطاق تاريخ مخصص' : 'Custom Date Range'}</option>
                </select>
              </div>

              {/* Custom Date Input Pickers */}
              <div className="md:col-span-5 space-y-1.5 text-start">
                <label className="block text-[10px] sm:text-[11px] font-bold text-slate-450 uppercase tracking-wider font-sans">
                  {language === 'ar' ? 'حدود نطاق التاريخ المخصص' : 'Custom Date Range limits'}
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        setDatePreset('custom');
                      }}
                      className="block w-full px-2.5 py-1.5 text-[11px] sm:text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/10 focus:border-slate-300 transition-all text-slate-700 font-medium"
                    />
                    {startDate && (
                      <span className="absolute -top-1.5 right-2 px-1 text-[8px] font-bold uppercase text-slate-400 bg-white border border-slate-100 rounded leading-none">From</span>
                    )}
                  </div>
                  <span className="text-slate-400 text-xs shrink-0 select-none">to</span>
                  <div className="relative flex-1">
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => {
                        setEndDate(e.target.value);
                        setDatePreset('custom');
                      }}
                      className="block w-full px-2.5 py-1.5 text-[11px] sm:text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/10 focus:border-slate-300 transition-all text-slate-700 font-medium"
                    />
                    {endDate && (
                      <span className="absolute -top-1.5 right-2 px-1 text-[8px] font-bold uppercase text-slate-400 bg-white border border-slate-100 rounded leading-none">To</span>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* Active filters state indicator */}
            {(selectedDept !== 'all' || startDate !== '' || endDate !== '') && (
              <div className="flex items-center justify-between bg-teal-50/50 border border-teal-100 rounded-xl px-3.5 py-2.5 animate-in slide-in-from-top duration-200">
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-teal-800 font-medium font-sans">
                  <span className="font-semibold uppercase tracking-wider text-[10px] bg-teal-100 text-teal-900 px-1.5 py-0.5 rounded">
                    {language === 'ar' ? 'التصفية النشطة:' : 'Active Filters:'}
                  </span>
                  {selectedDept !== 'all' && (
                    <span className="bg-white border border-teal-200/50 px-2 py-0.5 rounded-lg shadow-2xs">
                      {language === 'ar' ? 'القسم: ' : 'Department: '} <strong>{selectedDept}</strong>
                    </span>
                  )}
                  {(startDate || endDate) && (
                    <span className="bg-white border border-teal-200/50 px-2 py-0.5 rounded-lg shadow-2xs">
                      {language === 'ar' ? '📅 النطاق: ' : '📅 Range: '} <strong>{startDate || (language === 'ar' ? 'البداية' : 'Beginning')}</strong> {language === 'ar' ? 'إلى' : 'to'} <strong>{endDate || (language === 'ar' ? 'النهاية' : 'End')}</strong>
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDept('all');
                    setStartDate('');
                    setEndDate('');
                    setDatePreset('all');
                  }}
                  className="text-[10px] font-bold text-teal-700 hover:text-teal-900 border-b border-teal-300 hover:border-teal-500 transition-all cursor-pointer whitespace-nowrap ml-2"
                >
                  {language === 'ar' ? 'إعادة التعيين' : 'Clear Filters'}
                </button>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-start">
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans">
              <div>
                <h3 className="font-bold text-slate-800 text-sm">{language === 'ar' ? 'سجلات صرف الأدوية في النظام الرئيسي' : 'System Raw Medication Records'}</h3>
                <p className="text-[11px] text-slate-400">
                  {language === 'ar' ? `إجمالي ${filteredRequests.length} طلبات مطابقة` : `Total of ${filteredRequests.length} matching requests`}
                </p>
              </div>
              <button
                type="button"
                disabled={filteredRequests.length === 0}
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl shadow-xs transition-colors cursor-pointer"
                title={filteredRequests.length === 0 ? (language === 'ar' ? "لا توجد سجلات لتصديرها" : "No records to export") : (language === 'ar' ? "تصدير القائمة الحالية إلى ملف CSV" : "Export current list to CSV")}
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </button>
            </div>

            <div className="divide-y divide-slate-100 max-h-110 overflow-y-auto">
              {filteredRequests.map((req) => (
                <div key={req.id} className="p-4 hover:bg-slate-55/40 transition-colors space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400 block">{req.id}</span>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-1.5 flex-wrap">
                        {req.medicationName}
                        <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-150">
                          {req.dosage}
                        </span>
                      </h4>
                    </div>

                    <span className="text-[10px] font-bold font-mono text-slate-500 border border-slate-200 bg-slate-50 px-2 py-1.5 rounded-lg shrink-0">
                      {req.status.replace(/_/g, ' ').toUpperCase()}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-slate-500 font-medium">
                    <span className="font-semibold text-slate-700">{req.employeeName}</span>
                    <span>•</span>
                    <span>For {req.recipientName} ({req.relationship})</span>
                    <span>•</span>
                    <span className="font-mono text-slate-400">{req.department}</span>
                  </div>

                  {req.tags && req.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1 pb-1">
                      {req.tags.map((tg) => {
                        let badgeColor = "bg-slate-50 text-slate-655 border-slate-200";
                        if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-200 font-extrabold";
                        else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-700 border-blue-200 font-extrabold";
                        else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-700 border-emerald-200 font-extrabold";
                        return (
                          <span key={tg} className={`inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[9px] border ${badgeColor}`}>
                            <span className="h-1 w-1 rounded-full bg-current"></span>
                            {tg}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Force Status Dropdown actions for Admin */}
                  <div className="flex flex-wrap items-center justify-between pt-2 border-t border-dashed border-slate-100 gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Force Status:</span>
                      <select
                        value={req.status}
                        onChange={(e) => onUpdateStatus(req.id, e.target.value as MedicationStatus, 'Forced status update by Platform Admin')}
                        className="py-1 px-1.5 text-[10px] font-bold rounded-md border border-slate-200 bg-white text-slate-700 cursor-pointer"
                      >
                        <option value="pending_review">Pending Review</option>
                        <option value="approved_by_reviewer">Approved by Reviewer</option>
                        <option value="rejected_by_reviewer">Rejected by Reviewer</option>
                        <option value="dispensed_by_pharmacy">Dispensed by Pharmacy</option>
                        <option value="prepared_by_prep_manager">Prepared by Prep</option>
                        <option value="received_by_coordinator">Received by Coord</option>
                        <option value="completed">Completed (Handed over)</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setExpandedTimelineId(expandedTimelineId === req.id ? null : req.id);
                        }}
                        className={`p-1 px-2.5 rounded-lg text-[10px] font-bold cursor-pointer transition-colors border ${
                          expandedTimelineId === req.id 
                            ? 'bg-teal-600 text-white border-teal-605 shadow-3xs'
                            : 'bg-white text-teal-650 border-teal-200 hover:bg-teal-50'
                        }`}
                      >
                        {expandedTimelineId === req.id 
                          ? (language === 'ar' ? 'إخفاء السجل' : 'Hide Timeline')
                          : (language === 'ar' ? 'عرض السجل' : 'View Timeline')
                        }
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`Admin Purge: Delete request ${req.id} permanently?`)) {
                            onDelete(req.id);
                          }
                        }}
                        className="p-1 px-2 hover:bg-rose-50 rounded-lg text-rose-605 font-bold text-[10px] border border-rose-100 transition-colors cursor-pointer"
                      >
                        Purge
                      </button>
                    </div>
                  </div>

                  {/* Visual timeline component (Collapsible) */}
                  {expandedTimelineId === req.id && (
                    <div className="pt-3 border-t border-slate-100 bg-slate-50/40 p-2 rounded-xl animate-in fade-in slide-in-from-top-4 duration-300">
                      <RequestTimeline request={req} logs={logs} language={language} />
                    </div>
                  )}
                </div>
              ))}

              {filteredRequests.length === 0 && (
                <div className="p-8 text-center text-slate-400 italic text-xs">
                  No matching database logs found.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

/* ========================================================================= */
/* 2. CLINICAL REVIEWER WORKSPACE VIEW
/* ========================================================================= */
interface ReviewerViewProps {
  requests: MedicationRequest[];
  onUpdateStatus: (id: string, nextStatus: MedicationStatus, notes?: string) => void;
  language: Language;
  logs: ActivityLog[];
}

function ReviewerView({ requests, onUpdateStatus, language, logs }: ReviewerViewProps) {
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [remarks, setRemarks] = useState('');

  const pendingRequests = requests.filter(r => r.status === 'pending_review');
  const activeRequest = requests.find(r => r.id === selectedRequestId) || pendingRequests[0];

  const handleAction = (status: 'approved_by_reviewer' | 'rejected_by_reviewer') => {
    if (!activeRequest) return;
    onUpdateStatus(activeRequest.id, status, remarks.trim() || 'No specific medical notes left.');
    setRemarks('');
    setSelectedRequestId(null);
    confetti({
      particleCount: 50,
      colors: status === 'approved_by_reviewer' ? ['#0ea5e9'] : ['#f43f5e']
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200" data-lang={language}>
      
      {/* Banner */}
      <div className="p-5 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-4 shadow-sm">
        <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
          <FileCheck className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-sm sm:text-base">Medical Triage & Prescriptions Assessor Portal</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-4xl leading-relaxed">
            As a licensed <strong>Clinical Reviewer</strong>, you must evaluate all requested medication dosages and clinical explanations submitted by staff. Make sure the requested substance matches the safety rules before approving of the dispatch.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Triage Queue (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <span className="font-bold text-slate-800 text-sm flex items-center gap-2">
                Clinical Inbox
                <span className="bg-blue-105 text-blue-800 font-semibold px-2 py-0.5 rounded-full text-xs">
                  {pendingRequests.length} Pending
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Inbox Live</span>
            </div>

            <div className="divide-y divide-slate-100 max-h-120 overflow-y-auto">
              {pendingRequests.map((req) => (
                <button
                  key={req.id}
                  onClick={() => {
                    setSelectedRequestId(req.id);
                    setRemarks('');
                  }}
                  className={`w-full text-left p-4 hover:bg-slate-55/40 transition-all flex justify-between items-start cursor-pointer border-l-4 ${
                    (activeRequest?.id === req.id) ? 'bg-blue-50/40 border-l-blue-500' : 'border-l-transparent'
                  }`}
                >
                  <div className="space-y-1 pr-2 min-w-0">
                    <span className="text-[10px] font-mono text-slate-400 block">{req.id}</span>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">{req.medicationName}</h4>
                    <span className="block text-xs text-slate-600 font-medium truncate">For: {req.recipientName} ({req.relationship})</span>
                    <span className="text-[10px] font-mono text-slate-450 uppercase block">{req.department}</span>
                    {req.tags && req.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {req.tags.map((tg) => {
                          let badgeColor = "bg-slate-50 text-slate-655 border-slate-200";
                          if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-205 font-bold";
                          else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-705 border-blue-205 font-bold";
                          else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-705 border-emerald-205 font-bold";
                          return (
                            <span key={tg} className={`inline-flex items-center gap-0.5 px-1 py-0.2 rounded text-[8px] border ${badgeColor}`}>
                              {tg}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    req.priority === 'urgent' 
                      ? 'bg-rose-50 text-rose-700 border border-rose-100'
                      : req.priority === 'high'
                      ? 'bg-amber-50 text-amber-700 border border-amber-100'
                      : 'bg-slate-50 text-slate-600 border border-slate-100'
                  }`}>
                    {req.priority}
                  </span>
                </button>
              ))}

              {pendingRequests.length === 0 && (
                <div className="p-12 text-center text-slate-500 space-y-2">
                  <CheckCircle className="h-10 w-10 text-emerald-500 mx-auto" />
                  <h4 className="font-bold text-slate-800">Everything Approved!</h4>
                  <p className="text-xs text-slate-400">All pending medication submissions in this session have been addressed and cleared.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Action Board (7 cols) */}
        <div className="lg:col-span-12 xl:col-span-7">
          {activeRequest ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
              
              <div className="border-b border-slate-100 pb-4 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-slate-400 font-bold block">Assigned Assessment File: {activeRequest.id}</span>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight mt-1">{activeRequest.medicationName}</h3>
                  <span className="text-xs text-slate-500 font-mono italic block">Required dosage: {activeRequest.dosage}</span>
                  {activeRequest.tags && activeRequest.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {activeRequest.tags.map((tg) => {
                        let badgeColor = "bg-slate-100 text-slate-705 border-slate-205";
                        if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-205 font-bold";
                        else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-705 border-blue-205 font-bold";
                        else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-705 border-emerald-205 font-bold";
                        return (
                          <span key={tg} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] border ${badgeColor}`}>
                            <span className="h-1 w-1 rounded-full bg-current"></span>
                            {tg}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Submitted At</span>
                  <span className="text-xs font-bold text-slate-700 block">{new Date(activeRequest.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Patient Details */}
              <div className="p-4.5 bg-slate-50 border border-slate-200 rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-medium">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400">Patient Recipient</span>
                  <div className="text-slate-800 font-bold mt-0.5">{activeRequest.recipientName}</div>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400">Relationship</span>
                  <div className="text-slate-800 font-bold mt-0.5">{activeRequest.relationship}</div>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400">Staff Sponsor</span>
                  <div className="text-slate-800 mt-0.5 font-bold flex items-center gap-1">
                    <User className="h-3. w-3 text-slate-400" />
                    {activeRequest.employeeName}
                  </div>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400">Co. Department</span>
                  <div className="text-slate-800 mt-0.5 font-semibold font-mono">{activeRequest.department}</div>
                </div>
              </div>

              {/* Medical Reason */}
              <div className="space-y-1.5 p-4 bg-blue-50/30 border border-blue-100 rounded-2xl">
                <span className="text-[10px] uppercase font-bold text-blue-800 tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4" />
                  Stated Clinical Symptoms & Justifications
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans mt-1">
                  "{activeRequest.reason}"
                </p>
              </div>

              {/* Status Milestone Timeline & Logs */}
              <RequestTimeline request={activeRequest} logs={logs} language={language} />

              {/* Action Inputs */}
              <div className="space-y-3 pt-2">
                <label htmlFor="reviewer-remarks" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Reviewer Clinical Remarks & Notes <span className="text-slate-400 font-normal">(Visible on dispatch labels)</span>
                </label>
                <textarea
                  id="reviewer-remarks"
                  rows={3}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="e.g. Approved. Confirm medication stock aligns with standard non-sedative asthma protocols..."
                  className="block w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/10 focus:border-slate-350 transition-all text-slate-800 placeholder:text-slate-400 resize-none"
                />
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <button
                  onClick={() => handleAction('approved_by_reviewer')}
                  className="flex-1 py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-xs text-center"
                >
                  Approve & Forward to Pharmacy
                </button>
                <button
                  onClick={() => handleAction('rejected_by_reviewer')}
                  className="py-3 px-4 bg-slate-100 hover:bg-rose-50 text-slate-605 hover:text-rose-750 font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-slate-200 cursor-pointer"
                >
                  Reject Request
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-slate-100 border border-slate-250 py-16 text-center text-slate-400 rounded-3xl italic text-xs">
              Open a request card on the left to start medical triage assessment.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

/* ========================================================================= */
/* 3. OPERATIONAL DATA ENTRY WORKSPACE VIEW
/* ========================================================================= */
interface DataEntryViewProps {
  onAddRequest: (req: MedicationRequest) => void;
  language: Language;
}

function DataEntryView({ onAddRequest, language }: DataEntryViewProps) {
  // Input fields
  const [employeeName, setEmployeeName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [department, setDepartment] = useState('Engineering');
  const [recipientName, setRecipientName] = useState('');
  const [relationship, setRelationship] = useState<'Self' | 'Spouse' | 'Child' | 'Parent' | 'Other'>('Self');
  const [medicationName, setMedicationName] = useState('');
  const [dosage, setDosage] = useState('');
  const [reason, setReason] = useState('');
  const [priority, setPriority] = useState<'standard' | 'high' | 'urgent'>('standard');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Routine']);

  const validate = () => {
    return employeeName.trim().length > 0 && 
           employeeId.trim().length > 0 && 
           recipientName.trim().length > 0 && 
           medicationName.trim().length > 0 && 
           dosage.trim().length > 0 && 
           reason.trim().length >= 10;
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newRequest: MedicationRequest = {
      id: `REQ-${Math.floor(20000 + Math.random() * 70000)}`,
      employeeName: employeeName.trim(),
      employeeId: employeeId.toUpperCase().trim(),
      department,
      recipientName: recipientName.trim(),
      relationship,
      medicationName: medicationName.trim(),
      dosage: dosage.trim(),
      reason: reason.trim(),
      priority,
      tags: selectedTags,
      status: 'pending_review',
      createdAt: new Date().toISOString(),
      submittedBy: `Data Entry Operator`
    };

    onAddRequest(newRequest);
    
    // Clear forms
    setEmployeeName('');
    setEmployeeId('');
    setRecipientName('');
    setMedicationName('');
    setDosage('');
    setReason('');
    setSelectedTags(['Routine']);
    
    confetti({
      particleCount: 50,
      colors: ['#0d9488']
    });
  };

  // Simulated raw CSV file upload action
  const handleSimulateCSV = () => {
    const mockImports = [
      { emp: 'Alan Turing', empId: 'EMP-9001', dept: 'Engineering', rec: 'Alan Turing', rel: 'Self', med: 'Atorvastatin', dose: '20mg once daily', reason: 'High cholesterol preventive maintenance prescription.', tags: ['Maintenance'] },
      { emp: 'Ada Lovelace', empId: 'EMP-9002', dept: 'Engineering', rec: 'Byron Lovelace', rel: 'Child', med: 'Omeprazole', dose: '10mg once daily', reason: 'Acid reflux pediatric relief during spring weather changes.', tags: ['Routine'] },
      { emp: 'Grace Hopper', empId: 'EMP-9003', dept: 'Operations', rec: 'Grace Hopper', rel: 'Self', med: 'Ibuprofen', dose: '200mg as needed', reason: 'Repetitive strain relief post typewriter/keyboard maintenance sessions.', tags: ['Routine'] }
    ];

    mockImports.forEach((row) => {
      const newRequest: MedicationRequest = {
        id: `REQ-${Math.floor(30020 + Math.random() * 60000)}`,
        employeeName: row.emp,
        employeeId: row.empId,
        department: row.dept,
        recipientName: row.rec,
        relationship: row.rel as any,
        medicationName: row.med,
        dosage: row.dose,
        reason: row.reason,
        priority: 'standard',
        tags: row.tags,
        status: 'pending_review',
        createdAt: new Date().toISOString(),
        submittedBy: 'CSV File Bulk Upload'
      };
      onAddRequest(newRequest);
    });

    confetti({
      particleCount: 100,
      spread: 70
    });
    alert('Simulated import success: 3 records generated in pipeline.');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200" data-lang={language}>
      
      {/* Description Header */}
      <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
        <div>
          <h3 className="font-bold text-base tracking-tight flex items-center gap-2">
            Data Entry Clerk Terminal
            <span className="text-[10px] bg-slate-850 px-2.5 py-0.5 border border-slate-800 rounded text-teal-400 font-mono tracking-wider">
              OPERATIONAL
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Clerks can manually enter medical paper forms received from physical clinics or bulk upload spreadsheets via simulated digital interfaces.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSimulateCSV}
          className="px-4 py-2 bg-gradient-to-r from-teal-500 to-sky-600 hover:from-teal-650 hover:to-sky-705 text-white text-xs font-bold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Upload className="h-4.5 w-4.5 text-white" />
          Import Mock .CSV Sheet Log
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Paper-to-Digital Manual Entry form (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
            <span className="font-bold text-slate-800 text-sm">Paper Prescription Form Converter</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Input Gate</span>
          </div>

          <form onSubmit={handleManualAdd} className="p-6 space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Employee ID */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Employee ID</label>
                <input
                  type="text"
                  required
                  placeholder="EMP-8025"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  className={`w-full p-2 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-805 placeholder-slate-400 focus:outline-hidden focus:border-teal-500 transition-all font-mono uppercase`}
                />
              </div>

              {/* Employee Name */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Full Sponsor Employee Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Oliver Queen"
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  className="w-full p-2 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-805 placeholder-slate-450 focus:outline-hidden focus:border-teal-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Recipient Patient */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Recipient Patient Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. William Queen"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full p-2 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-805 focus:outline-hidden focus:border-teal-500"
                />
              </div>

              {/* Relationship dropdown */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Relationship</label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value as any)}
                  className="w-full p-2 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-805"
                >
                  <option value="Self">Self</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Child">Child</option>
                  <option value="Parent">Parent</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Department */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full p-2 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-850"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Operations">Operations</option>
                  <option value="Finance">Finance</option>
                  <option value="Executive Suite">Executive Suite</option>
                </select>
              </div>

              {/* Medication Name */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-[10px] uppercase font-bold text-slate-500">Medication Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ibuprofen (Advil)"
                  value={medicationName}
                  onChange={(e) => setMedicationName(e.target.value)}
                  className="w-full p-2 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-805 focus:outline-hidden focus:border-teal-500 font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Dosage */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Dosage Specs</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 400mg every 6 hours as needed"
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  className="w-full p-2 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-805"
                />
              </div>

              {/* Priority */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Priority Level</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full p-2 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-800"
                >
                  <option value="standard">Standard</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* Medical reason */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-500">Clinical Reason stated on paperwork</label>
              <textarea
                required
                rows={2}
                placeholder="Diagnostic criteria / reasons described on physical clinic paperwork..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full p-2.5 text-xs sm:text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-800 focus:outline-hidden focus:border-teal-500 resize-none font-sans"
              />
            </div>

            {/* Tags Selection Component */}
            <div className="space-y-1 text-start">
              <label className="text-[10px] uppercase font-bold text-slate-500 block">
                Prescription Tags / Classification
              </label>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Urgent', 'Routine', 'Maintenance'].map((t) => {
                  const isSelected = selectedTags.includes(t);
                  let activeStyle = '';
                  if (t === 'Urgent') activeStyle = 'bg-rose-100 text-rose-800 border-rose-300 ring-2 ring-rose-300';
                  else if (t === 'Routine') activeStyle = 'bg-blue-100 text-blue-805 border-blue-300 ring-2 ring-blue-300';
                  else if (t === 'Maintenance') activeStyle = 'bg-emerald-100 text-emerald-805 border-emerald-300 ring-2 ring-emerald-300';

                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        if (isSelected) {
                          setSelectedTags(selectedTags.filter(x => x !== t));
                        } else {
                          setSelectedTags([...selectedTags, t]);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                        isSelected 
                          ? activeStyle 
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
                      <span>{t}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-xs transition-colors"
            >
              Convert and Submit to Triage
            </button>

          </form>
        </div>

        {/* Right Side: Simple mock checklist (5 cols) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
          <h4 className="font-bold text-slate-800 text-xs sm:text-sm tracking-tight flex items-center gap-1.5 border-b border-slate-100 pb-3">
            <Clipboard className="h-4 w-4 text-slate-400" />
            Operator Verification List
          </h4>
          
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Paper-to-digital transcription requires double-blind checks. Confirm the following criteria are verified physically:
          </p>

          <ul className="space-y-2.5 mt-2 text-xs text-slate-605 font-medium">
            <li className="flex items-start gap-2">
              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Medication name spelling matches official FDA/clinical taxonomy.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Full employee signature present on the original physical card.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Dosage rates are standard, non-sedating, and not high-risk controlled items.</span>
            </li>
          </ul>

          <div className="pt-2">
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-150 text-[10px] text-slate-450 leading-relaxed">
              <span className="block font-bold text-slate-600 uppercase mb-0.5">Integration Output Target</span>
              System submits standard requests directly into the clinic's review backlog with 'Data Entry Operator' signatures.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

/* ========================================================================= */
/* 4. PREPARATION OPERATION MANAGER WORKSPACE VIEW
/* ========================================================================= */
interface PrepManagerViewProps {
  requests: MedicationRequest[];
  onUpdateStatus: (id: string, nextStatus: MedicationStatus, notes?: string) => void;
  language: Language;
}

function PrepManagerView({ requests, onUpdateStatus, language }: PrepManagerViewProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'prepared'>('pending');
  const [printLabelRequest, setPrintLabelRequest] = useState<MedicationRequest | null>(null);

  const pendingPrep = requests.filter(r => r.status === 'dispensed_by_pharmacy');
  const finishedPrep = requests.filter(r => r.status === 'prepared_by_prep_manager' || r.status === 'received_by_coordinator' || r.status === 'completed');

  const handlePrepare = (id: string) => {
    onUpdateStatus(id, 'prepared_by_prep_manager', 'Medications physically sorted, custom-labeled, packed in heat-sealed safety bags, and routed via courier to ground coordinator. ');
    confetti({
      particleCount: 50,
      colors: ['#0d9488']
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200" data-lang={language}>
      
      {/* Banner */}
      <div className="p-5 bg-teal-50 border border-teal-200 rounded-2xl flex items-start gap-4">
        <div className="p-2.5 bg-teal-100 text-teal-600 rounded-xl shrink-0">
          <Package className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 text-sm sm:text-base">Packing & Preparation Logistical Dashboard</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-4xl leading-relaxed">
            As the <strong>Preparation Operation Manager</strong>, you receive verified medication batches delivered from the apocathery pharmacy list. Your duty is to bundle them, stamp barcode seals, and dispatch packages to designated company coordinators.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-200/60 p-1 rounded-xl max-w-sm border border-slate-100 shadow-3xs">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'pending' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          To Pack ({pendingPrep.length})
        </button>
        <button
          onClick={() => setActiveTab('prepared')}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'prepared' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Dispatched ({finishedPrep.length})
        </button>
      </div>

      {/* List content */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="divide-y divide-slate-100">
          {(activeTab === 'pending' ? pendingPrep : finishedPrep).map((req) => (
            <div key={req.id} className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400">{req.id}</span>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">{req.medicationName}</h4>
                  <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 border border-teal-100 rounded-md">
                    {req.dosage}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-550 font-medium">
                  <span className="font-semibold text-slate-700">{req.recipientName}</span>
                  <span>({req.relationship})</span>
                  <span>•</span>
                  <span>Sponsoring employee: {req.employeeName}</span>
                  <span>•</span>
                  <span>Building Drop: {req.department}</span>
                </div>

                {req.tags && req.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {req.tags.map((tg) => {
                      let badgeColor = "bg-slate-50 text-slate-655 border-slate-200";
                      if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-205 font-bold";
                      else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-705 border-blue-205 font-bold";
                      else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-705 border-emerald-205 font-bold";
                      return (
                        <span key={tg} className={`inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[9px] border ${badgeColor}`}>
                          <span className="h-1 w-1 rounded-full bg-current"></span>
                          {tg}
                        </span>
                      );
                    })}
                  </div>
                )}

                <div className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                  <Clock className="h-3.5 w-3.5 text-slate-350" />
                  <span>Submitted {new Date(req.createdAt).toLocaleString()}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0 select-none">
                <button
                  onClick={() => setPrintLabelRequest(req)}
                  className="px-3.5 py-1.5 hover:bg-slate-105 border border-slate-250 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  <FileText className="h-4 w-4" />
                  Print Label barcode
                </button>

                {activeTab === 'pending' && (
                  <button
                    onClick={() => handlePrepare(req.id)}
                    className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Package className="h-4 w-4" />
                    Heat-Seal & Courier Ship
                  </button>
                )}
              </div>
            </div>
          ))}

          {(activeTab === 'pending' ? pendingPrep : finishedPrep).length === 0 && (
            <div className="p-12 text-center text-slate-420 italic text-xs space-y-1.5">
              <Package className="h-9 w-9 text-slate-300 mx-auto" />
              <h4 className="font-bold text-slate-700 not-italic">Fulfillment queue empty</h4>
              <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto">
                No medication requests currently require packaging actions for this filter.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* CSS-based Barcode Prescription Shipping Label Pop-up */}
      {printLabelRequest && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 w-full max-w-md rounded-2xl p-6 border border-slate-200 shadow-2xl relative space-y-4 font-mono select-text">
            
            <button
              onClick={() => setPrintLabelRequest(null)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
              title="Close Label Viewer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Simulated Label Header */}
            <div className="border-b-2 border-dashed border-slate-900 pb-3 text-center space-y-1">
              <div className="font-sans font-black tracking-tight text-lg uppercase flex items-center justify-center gap-1">
                <Package className="h-5 w-5 text-slate-800" />
                MedDispense Logistic
              </div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Medical dispatch parcel</p>
            </div>

            {/* Barcode representation */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col items-center justify-center space-y-1.5 select-none animate-pulse">
              <div className="flex gap-[1.5px] items-stretch h-12 w-full justify-center">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-slate-900 rounded-xs"
                    style={{
                      width: i % 5 === 0 ? '3.5px' : i % 3 === 0 ? '1px' : i % 2 === 0 ? '2px' : '0.5px'
                    }}
                  />
                ))}
              </div>
              <span className="text-[9px] font-bold tracking-[0.3em] text-slate-650">*{printLabelRequest.id}*</span>
            </div>

            {/* Specs list */}
            <div className="text-xs space-y-2 border-b-2 border-dashed border-slate-900 pb-3 font-sans">
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase text-[9px] font-mono">Patient Beneficiary:</span>
                <span className="font-bold text-slate-900 text-right">{printLabelRequest.recipientName} ({printLabelRequest.relationship})</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase text-[9px] font-mono">Prescription Item:</span>
                <span className="font-bold text-slate-900 text-right">{printLabelRequest.medicationName} ({printLabelRequest.dosage})</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase text-[9px] font-mono">Building Delivery:</span>
                <span className="font-bold text-slate-900 text-right">Dept: {printLabelRequest.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase text-[9px] font-mono">Corporate Sponsor:</span>
                <span className="font-bold text-slate-705 text-right">{printLabelRequest.employeeName} ({printLabelRequest.employeeId})</span>
              </div>
            </div>

            {/* Remarks brief */}
            <p className="text-[10px] text-slate-500 italic text-center font-sans">
              "Packed securely under temperature controlled supervision."
            </p>

            <button
              onClick={() => {
                window.print();
              }}
              className="w-full py-2 bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-colors"
            >
              Print Physical Dispatch Stamp
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

/* ========================================================================= */
/* 5. ON-GROUND COMPANY COORDINATOR WORKSPACE VIEW
/* ========================================================================= */
interface CompanyCoordinatorViewProps {
  requests: MedicationRequest[];
  onUpdateStatus: (id: string, nextStatus: MedicationStatus, notes?: string) => void;
  language: Language;
}

function CompanyCoordinatorView({ requests, onUpdateStatus, language }: CompanyCoordinatorViewProps) {
  const [activeTab, setActiveTab] = useState<'to-receive' | 'ready-to-handover' | 'delivered'>('to-receive');
  
  // Status categorization
  const toReceive = requests.filter(r => r.status === 'prepared_by_prep_manager');
  const readyToHandover = requests.filter(r => r.status === 'received_by_coordinator');
  const completedDeliveries = requests.filter(r => r.status === 'completed');

  const handleGroundAcknowledge = (id: string) => {
    onUpdateStatus(id, 'received_by_coordinator', 'Package arrived physically on-ground at local company mail desk. Pending handover to employee.');
    confetti({
      particleCount: 50,
      colors: ['#0d9488']
    });
  };

  const handleHandoverHandout = (id: string) => {
    onUpdateStatus(id, 'completed', 'Medications successfully handed over and signed for by employee physically on-ground.');
    confetti({
      particleCount: 100,
      spread: 70,
      colors: ['#10b981', '#3b82f6']
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200" data-lang={language}>
      
      {/* Banner */}
      <div className="p-5 bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-200 rounded-2xl flex items-start gap-4">
        <div className="p-2.5 bg-sky-100 text-sky-600 rounded-xl shrink-0">
          <Truck className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-bold text-slate-850 text-sm sm:text-base">On-Ground Building Coordinator Portal</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-4xl leading-relaxed">
            As the <strong>Company Coordinator</strong>, you are responsible for the safe physical reception of medications on-ground. You accept the delivery packages from dispatch, hold them securely, and sign them off to employees on-ground.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-205/60 p-1 rounded-xl max-w-lg border border-slate-100 shadow-3xs overflow-x-auto gap-1">
        <button
          onClick={() => setActiveTab('to-receive')}
          className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'to-receive' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          In Transit ({toReceive.length})
        </button>
        <button
          onClick={() => setActiveTab('ready-to-handover')}
          className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'ready-to-handover' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Ready for Handover ({readyToHandover.length})
        </button>
        <button
          onClick={() => setActiveTab('delivered')}
          className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'delivered' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Completed Handouts ({completedDeliveries.length})
        </button>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="divide-y divide-slate-100">
          
          {activeTab === 'to-receive' && toReceive.map((req) => (
            <div key={req.id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1 text-start">
                <span className="text-[10px] font-mono text-slate-400 font-bold block">{req.id}</span>
                <h4 className="font-black text-slate-900 text-sm sm:text-base">{req.medicationName}</h4>
                <p className="text-xs text-slate-600 font-medium">To: <span className="font-bold">{req.recipientName}</span> (Sponsor: {req.employeeName} - {req.employeeId})</p>
                {req.tags && req.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {req.tags.map((tg) => {
                      let badgeColor = "bg-slate-50 text-slate-700 border-slate-202";
                      if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-205 font-bold";
                      else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-705 border-blue-205 font-bold";
                      else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-750 border-emerald-205 font-bold";
                      return (
                        <span key={tg} className={`inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[9px] border ${badgeColor}`}>
                          <span className="h-1 w-1 rounded-full bg-current"></span>
                          {tg}
                        </span>
                      );
                    })}
                  </div>
                )}
                <div className="text-[10px] font-mono text-slate-400">Shipped yesterday via Central Courier services.</div>
              </div>
              
              <button
                onClick={() => handleGroundAcknowledge(req.id)}
                className="px-4 py-1.5 bg-teal-650 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs whitespace-nowrap"
              >
                Acknowledge Raw Reception On-Ground
              </button>
            </div>
          ))}

          {activeTab === 'ready-to-handover' && readyToHandover.map((req) => (
            <div key={req.id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1 text-start">
                <span className="text-[10px] font-mono text-slate-400 font-bold block">{req.id}</span>
                <h4 className="font-black text-slate-900 text-sm sm:text-base">{req.medicationName}</h4>
                <p className="text-xs text-slate-650 font-medium">Recipient: <span className="font-bold text-teal-800">{req.recipientName}</span> (Sponsor: {req.employeeName})</p>
                {req.tags && req.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {req.tags.map((tg) => {
                      let badgeColor = "bg-slate-50 text-slate-700 border-slate-202";
                      if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-205 font-bold";
                      else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-705 border-blue-205 font-bold";
                      else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-750 border-emerald-205 font-bold";
                      return (
                        <span key={tg} className={`inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[9px] border ${badgeColor}`}>
                          <span className="h-1 w-1 rounded-full bg-current"></span>
                          {tg}
                        </span>
                      );
                    })}
                  </div>
                )}
                <div className="text-[10px] font-mono text-amber-600 font-bold uppercase bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100 max-w-fit mt-1">
                  Awaiting Physical Desk Collection
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleHandoverHandout(req.id)}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs whitespace-nowrap"
                >
                  Verify ID & Handover Medicine
                </button>
              </div>
            </div>
          ))}

          {activeTab === 'delivered' && completedDeliveries.map((req) => (
            <div key={req.id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1 text-start">
                <span className="text-[10px] font-mono text-slate-400 font-bold block">{req.id}</span>
                <h4 className="font-semibold text-slate-500 line-through text-xs sm:text-sm">{req.medicationName}</h4>
                <p className="text-xs text-slate-500">Delivered directly to {req.recipientName} (Sponsor: {req.employeeName})</p>
                {req.tags && req.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {req.tags.map((tg) => {
                      let badgeColor = "bg-slate-50 text-slate-700 border-slate-202";
                      if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-205 font-bold";
                      else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-705 border-blue-205 font-bold";
                      else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-750 border-emerald-205 font-bold";
                      return (
                        <span key={tg} className={`inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[9px] border ${badgeColor}`}>
                          <span className="h-1 w-1 rounded-full bg-current"></span>
                          {tg}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-105 px-3 py-1 rounded-xl">
                ✔ Dispensation Completed
              </span>
            </div>
          ))}

          {/* Fallback empty view */}
          {((activeTab === 'to-receive' ? toReceive : activeTab === 'ready-to-handover' ? readyToHandover : completedDeliveries).length === 0) && (
            <div className="p-12 text-center text-slate-400 font-sans italic text-xs">
              No packages found matching this shipment phase.
            </div>
          )}

        </div>
      </div>

    </div>
  );
}

/* ========================================================================= */
/* 6. CENTRAL PHARMACY ADMIN WORKSPACE VIEW
/* ========================================================================= */
interface PharmacyAdminViewProps {
  requests: MedicationRequest[];
  onUpdateStatus: (id: string, nextStatus: MedicationStatus, notes?: string) => void;
  language: Language;
}

function PharmacyAdminView({ requests, onUpdateStatus, language }: PharmacyAdminViewProps) {
  const pendingPharmacy = requests.filter(r => r.status === 'approved_by_reviewer');
  const dispensedPharmacy = requests.filter(r => r.status !== 'pending_review' && r.status !== 'approved_by_reviewer' && r.status !== 'rejected_by_reviewer');

  const handleDispenseItem = (id: string) => {
    onUpdateStatus(id, 'dispensed_by_pharmacy', 'Stock allocated & prescription package checked directly by Central Hospital Apothecary.');
    confetti({
      particleCount: 50,
      colors: ['#a855f7'] // purple theme for pharmacy
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200" data-lang={language}>
      
      {/* Banner */}
      <div className="p-5 bg-purple-50/70 border border-purple-200 rounded-2xl flex items-start gap-4">
        <div className="p-2.5 bg-purple-105 text-purple-600 rounded-xl shrink-0">
          <Building className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-sm sm:text-base">Central Pharmacy Apothecary Control Panel</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-4xl leading-relaxed">
            As the <strong>Pharmacy Admin</strong>, you overlook raw medical inventories and pharmacy storage. Clinical reviewers approve requests, placing them into your apothecary queue. Fill the chemical stock and route them to packaging managers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: dispense requests (2/3 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <span className="font-bold text-slate-800 text-sm flex items-center gap-1">
                Awaiting Apothecary Stock allocation
                <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                  {pendingPharmacy.length}
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Central Pharmacy Hub</span>
            </div>

            <div className="divide-y divide-slate-105">
              {pendingPharmacy.map((req) => (
                <div key={req.id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-purple-50/5 transition-colors">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 block">{req.id}</span>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">{req.medicationName}</h4>
                    <p className="text-xs text-slate-600">Prescribed: {req.dosage} for <strong className="text-slate-800">{req.recipientName}</strong> ({req.relationship})</p>
                    {req.tags && req.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {req.tags.map((tg) => {
                          let badgeColor = "bg-slate-50 text-slate-700 border-slate-202";
                          if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-205 font-bold";
                          else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-705 border-blue-205 font-bold";
                          else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-750 border-emerald-205 font-bold";
                          return (
                            <span key={tg} className={`inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[9px] border ${badgeColor}`}>
                              <span className="h-1 w-1 rounded-full bg-current"></span>
                              {tg}
                            </span>
                          );
                        })}
                      </div>
                    )}
                    <p className="text-[11px] text-slate-500 italic bg-slate-50 p-2 rounded-lg border border-slate-150 mt-1">
                      Reason: "{req.reason}"
                    </p>
                  </div>

                  <button
                    onClick={() => handleDispenseItem(req.id)}
                    className="px-4 py-2 bg-purple-650 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs tracking-wide shrink-0"
                  >
                    Allocate & Dispense Stock
                  </button>
                </div>
              ))}

              {pendingPharmacy.length === 0 && (
                <div className="p-12 text-center text-slate-400 italic text-xs space-y-1.5">
                  <Building className="h-8 w-8 text-slate-300 mx-auto" />
                  <h4 className="font-bold text-slate-700 not-italic">Stock allocation full</h4>
                  <p className="text-[11px] text-slate-400">All currently approved medications have been packaged and released.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Pharmacy Stock Stats (1/3 cols) */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <h4 className="font-bold text-slate-800 text-xs sm:text-sm border-b border-slate-100 pb-3 flex items-center gap-1.5">
              <Clipboard className="h-4 w-4 text-purple-600" />
              Prescribed Drug Registry Logs
            </h4>
            
            <p className="text-xs text-slate-550 leading-relaxed">
              Below represents the central facility inventory records dispensed during search sessions:
            </p>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {dispensedPharmacy.map((dp) => (
                <div key={dp.id} className="p-2 border border-slate-100 rounded-lg text-[11px] flex justify-between items-center bg-slate-50">
                  <div className="truncate">
                    <span className="font-bold text-slate-700 block truncate">{dp.medicationName}</span>
                    <span className="text-[9px] text-slate-400 font-mono">ID: {dp.id}</span>
                  </div>
                  <span className="text-[9px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100 shrink-0">
                    Allocated
                  </span>
                </div>
              ))}

              {dispensedPharmacy.length === 0 && (
                <span className="block text-xs text-slate-400 italic">No inventory dispatched yet.</span>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

/* ========================================================================= */
/* 7. EMPLOYEE USER STORIES WORKSPACE VIEW (Self & Family)
/* ========================================================================= */
interface EmployeeViewProps {
  currentUser: UserProfile;
  requests: MedicationRequest[];
  onAddRequest: (req: MedicationRequest) => void;
  onDeleteRequest: (id: string) => void;
  language: Language;
  logs: ActivityLog[];
}

function EmployeeView({ currentUser, requests, onAddRequest, onDeleteRequest, language, logs }: EmployeeViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [expandedTimelineId, setExpandedTimelineId] = useState<string | null>(null);

  // Form State
  const [recipientName, setRecipientName] = useState('');
  const [relationship, setRelationship] = useState<'Self' | 'Spouse' | 'Child' | 'Parent' | 'Other'>('Self');
  const [medications, setMedications] = useState<Array<{ id: string; name: string; dosage: string }>>([
    { id: Math.random().toString(), name: '', dosage: '' }
  ]);
  const [reason, setReason] = useState('');
  const [priority, setPriority] = useState<'standard' | 'high' | 'urgent'>('standard');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Routine']);
  const [focusedMedIndex, setFocusedMedIndex] = useState<number | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!recipientName.trim()) {
      errs.recipientName = language === 'ar' ? 'اسم المستفيد الرباعي بالكامل مطلوب' : 'Full name of beneficiary is required';
    }
    
    // Validate that at least one medication has been specified
    const activeMeds = medications.filter(m => m.name.trim().length > 0);
    if (activeMeds.length === 0) {
      errs.medications = language === 'ar' ? 'يرجى إدخال دواء مزمن واحد على الأقل في القائمة ذاتية التوسع' : 'Please configure at least one chronic medication';
    } else {
      activeMeds.forEach((m, idx) => {
        if (!m.dosage.trim()) {
          errs[`dosage_${idx}`] = language === 'ar' ? `الجرعة وتكرار الصرف مطلوب للدواء #${idx + 1}` : `Dosage specifications are required for Medication #${idx + 1}`;
        }
      });
    }

    if (!reason.trim() || reason.trim().length < 15) {
      errs.reason = language === 'ar' ? 'يرجى كتابة التفاصيل السريرية الكافية (الحد الأدنى ١٥ حرفاً)' : 'Please provide clinical/justification details (minimum 15 characters)';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const activeMeds = medications.filter(m => m.name.trim().length > 0);

    // Loop and add the requests sequentially
    activeMeds.forEach((m) => {
      const newRequest: MedicationRequest = {
        id: `REQ-${Math.floor(10000 + Math.random() * 90000)}`,
        employeeName: currentUser.name,
        employeeId: currentUser.employeeId || 'EMP-DUMMY',
        department: currentUser.department || 'Engineering',
        recipientName: relationship === 'Self' ? currentUser.name : recipientName.trim(),
        relationship,
        medicationName: m.name.trim(),
        dosage: m.dosage.trim(),
        reason: reason.trim(),
        priority,
        tags: selectedTags,
        status: 'pending_review',
        createdAt: new Date().toISOString(),
        submittedBy: currentUser.name
      };
      onAddRequest(newRequest);
    });

    // Reset Form
    setRecipientName('');
    setRelationship('Self');
    setMedications([{ id: Math.random().toString(), name: '', dosage: '' }]);
    setReason('');
    setSelectedTags(['Routine']);
    setErrors({});
    setShowForm(false);

    confetti({
      particleCount: 100,
      origin: { y: 0.6 }
    });
  };

  const handleMedNameChange = (idx: number, val: string) => {
    const updated = [...medications];
    updated[idx].name = val;
    setMedications(updated);

    // Auto-expanding step-by-step: 
    // When choosing/typing the first medicine, the next empty slot is automatically appended down the line!
    if (val.trim().length >= 1 && idx === medications.length - 1 && medications.length < 5) {
      setMedications([...updated, { id: Math.random().toString(), name: '', dosage: '' }]);
    }
  };

  const handleMedDosageChange = (idx: number, val: string) => {
    const updated = [...medications];
    updated[idx].dosage = val;
    setMedications(updated);
  };

  const removeMedicationRow = (idx: number) => {
    if (medications.length === 1) {
      setMedications([{ id: Math.random().toString(), name: '', dosage: '' }]);
      return;
    }
    const updated = medications.filter((_, i) => i !== idx);
    setMedications(updated);
    
    // Clean associated errors
    const cleanedErrs = { ...errors };
    delete cleanedErrs[`dosage_${idx}`];
    setErrors(cleanedErrs);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200" data-lang={language}>
      
      {/* Intro Banner - Amazon Styled, Easy to Use */}
      <div className="bg-white p-5 rounded-lg border border-slate-250 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-xs text-start">
        <div className="space-y-1">
          <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <HeartPulse className="h-5 w-5 text-[#e47911]" />
            {language === 'ar' ? 'بوابة الرعاية الطبية للأقارب والموظفين' : 'Employee & First-Degree Relative Health Care Portal'}
          </h3>
          <p className="text-xs text-slate-500 max-w-3xl leading-relaxed">
            {language === 'ar' 
              ? 'مخصصة لمجموعات الموظفين لطلب وتحديث الأدوية الطبية المزمنة لأنفسهم أو لأقاربهم من الدرجة الأولى من خلال أداة التوزيع التلقائي الذكية.'
              : 'Designed for corporate employees to easily declare and update recurring chronic medication requirements for themselves or First-Degree relatives (Spouse, Child, Parent).'}
          </p>
        </div>

        <button
          onClick={() => {
            setShowForm(!showForm);
            setRelationship('Self');
            setRecipientName(currentUser.name);
          }}
          className="px-5 py-2.5 bg-[#f0c14b] hover:bg-[#edd085] text-slate-900 font-bold text-xs uppercase tracking-wider rounded-md border border-[#a88734] transition-all cursor-pointer flex items-center gap-1.5 shadow-3xs shrink-0"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm 
            ? (language === 'ar' ? 'إلغاء التحديث' : 'Cancel Setup') 
            : (language === 'ar' ? 'طلب وتحديث أدوية مزمنة' : 'Update Chronic Medicines')
          }
        </button>
      </div>

      {/* Dynamic Step-By-Step Auto Expanding Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-slate-300 shadow-md p-5 sm:p-6 max-w-2xl mx-auto space-y-5 animate-in slide-in-from-top-6 duration-200 text-start">
          
          <div className="border-b border-slate-150 pb-3 flex items-center justify-between">
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">
                {language === 'ar' ? 'تحديث جرعات الأدوية المزمنة للأقارب' : 'Chronic Prescription Dispatch Form'}
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {language === 'ar' ? 'تذكير: يقتصر الصرف على الأقارب من الدرجة الأولى' : 'Reminder: Permanent updates for first-degree relatives are automated'}
              </p>
            </div>
            <span className="text-[10px] text-[#007185] font-bold bg-[#fafbfc] px-2.5 py-1 border border-slate-200 rounded">
              {language === 'ar' ? 'فرز ذكي خطوة بخطوة' : 'Step-by-Step Interactive'}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Patient Context & Target Beneficiary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-500 block">
                  {language === 'ar' ? 'من هو المستفيد من الأدوية؟' : 'Target Recipient / Relationship'}
                </label>
                <select
                  value={relationship}
                  onChange={(e) => {
                    const r = e.target.value as any;
                    setRelationship(r);
                    if (r === 'Self') {
                      setRecipientName(currentUser.name);
                    } else {
                      setRecipientName('');
                    }
                  }}
                  className="w-full text-xs sm:text-sm p-2 bg-slate-50 border border-slate-250 rounded focus:border-[#e47911] focus:outline-hidden text-slate-800 font-semibold cursor-pointer"
                >
                  <option value="Self">{language === 'ar' ? 'أنا شخصياً (الموظف)' : 'Self (Company Group Employee)'}</option>
                  <option value="Spouse">{language === 'ar' ? 'الزوج / الزوجة (قريب درجة أولى)' : 'Spouse (First-Degree partner)'}</option>
                  <option value="Child">{language === 'ar' ? 'الابن / الابنة (قريب درجة أولى)' : 'Child (First-Degree dependent)'}</option>
                  <option value="Parent">{language === 'ar' ? 'الأب / الأم (قريب درجة أولى)' : 'Parent (First-Degree parent / elderly relative)'}</option>
                  <option value="Other">{language === 'ar' ? 'آخر - حفيد / وصاية كافلة' : 'Other (Legally authorized relative)'}</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-500 block">
                  {language === 'ar' ? 'اسم المستفيد الرباعي بالكامل' : 'Patient Legal Name'}
                </label>
                <input
                  type="text"
                  required
                  disabled={relationship === 'Self'}
                  placeholder={language === 'ar' ? 'أدخل اسم المريض بالكامل' : 'e.g. John Doe'}
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className={`w-full p-2 text-xs sm:text-sm bg-slate-50 border rounded text-slate-800 focus:outline-hidden focus:border-[#e47911] ${
                    relationship === 'Self' ? 'opacity-60 bg-slate-100 font-bold text-slate-600' : 'border-slate-250'
                  }`}
                />
                {errors.recipientName && <span className="text-[10px] font-semibold text-[#CC0C39] block mt-0.5">{errors.recipientName}</span>}
              </div>

            </div>

            {/* PROGRESSIVE AUTO-EXPANDING CHRONIC MEDS LIST */}
            <div className="space-y-3 bg-slate-50 p-3 border border-slate-200 rounded-lg">
              
              <div className="flex items-center justify-between">
                <h5 className="text-[11px] font-extrabold uppercase text-slate-600 tracking-wider text-start">
                  {language === 'ar' ? 'أدوية الحالة المزمنة المطلوبة (ذاتية التوسع خطوة بخطوة)' : 'Chronic Medications List (Step-by-Step Auto Expansion)'}
                </h5>
                <span className="text-[10px] text-slate-450 font-bold">
                  {medications.length} / 5 {language === 'ar' ? 'أقصى حد' : 'max'}
                </span>
              </div>

              {errors.medications && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 rounded text-[11px] text-[#CC0C39] font-semibold text-start">
                  {errors.medications}
                </div>
              )}

              <div className="space-y-3">
                {medications.map((med, idx) => {
                  return (
                    <div 
                      key={med.id} 
                      className="bg-white p-3 rounded border border-slate-250 shadow-3xs flex flex-col md:flex-row items-stretch md:items-end gap-3 hover:border-slate-350 transition-colors animate-in fade-in duration-150 relative text-start"
                    >
                      {/* Step Indicator */}
                      <div className="absolute top-2 left-2 md:static md:self-end h-6 w-6 rounded-full bg-[#131921] text-[#febd69] text-[10px] font-black flex items-center justify-center shrink-0">
                        {idx + 1}
                      </div>

                      {/* Medication Input */}
                      <div className="flex-1 space-y-1 relative pt-4 md:pt-0 pb-1">
                        <label className="text-[10px] font-bold text-slate-500">
                          {language === 'ar' ? `المكّون / اسم الدواء المزمن #${idx + 1}` : `Chronic Medication Name #${idx + 1}`}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={language === 'ar' ? 'ابتدئ الكتابة: كابتوبريل، ليبيدور...' : 'Type name (e.g. Lisinopril, Metformin)'}
                          value={med.name}
                          onChange={(e) => handleMedNameChange(idx, e.target.value)}
                          onFocus={() => {
                            setFocusedMedIndex(idx);
                          }}
                          onBlur={() => {
                            setTimeout(() => {
                              if (focusedMedIndex === idx) setFocusedMedIndex(null);
                            }, 250);
                          }}
                          className="w-full p-2 text-xs sm:text-sm bg-[#fafbfc] border border-slate-200 rounded text-slate-800 focus:outline-hidden focus:border-[#e47911] font-sans font-semibold"
                        />

                        {focusedMedIndex === idx && (
                          <div className="absolute z-55 left-0 right-0 max-w-sm mt-1 bg-white border border-slate-205 rounded shadow-lg max-h-40 overflow-y-auto divide-y divide-slate-100 ring-1 ring-slate-900/10">
                            {POPULAR_MEDICATIONS.filter(pm => pm.name.toLowerCase().includes(med.name.toLowerCase())).map((pm, pmIdx) => (
                              <button
                                key={pmIdx}
                                type="button"
                                onMouseDown={() => {
                                  handleMedNameChange(idx, pm.name);
                                }}
                                className="w-full text-start px-3 py-2 text-xs hover:bg-[#e7e9ec] text-slate-800 font-bold block cursor-pointer transition-colors"
                              >
                                {pm.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Dosage Input */}
                      <div className="w-full md:w-48 space-y-1 text-start">
                        <label className="text-[10px] font-bold text-slate-500">
                          {language === 'ar' ? 'الجرعة اليومية' : 'Dosage specifications'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={language === 'ar' ? 'مثال: 50ملغ مرتين يومياً' : 'e.g. 50mg daily'}
                          value={med.dosage}
                          onChange={(e) => handleMedDosageChange(idx, e.target.value)}
                          className="w-full p-2 text-xs sm:text-sm bg-[#fafbfc] border border-slate-200 rounded text-slate-800 focus:outline-hidden focus:border-[#e47911] font-medium"
                        />
                        {errors[`dosage_${idx}`] && (
                          <span className="text-[10px] font-semibold text-[#CC0C39] block mt-0.5">
                            {errors[`dosage_${idx}`]}
                          </span>
                        )}
                      </div>

                      {/* Remove Row Trigger */}
                      <button
                        type="button"
                        onClick={() => removeMedicationRow(idx)}
                        disabled={medications.length === 1 && med.name === ''}
                        className="p-2 border border-slate-200 hover:border-rose-300 hover:text-[#CC0C39] rounded text-slate-400 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed self-end bg-slate-50 hover:bg-rose-50/50"
                        title={language === 'ar' ? 'حذف هذا السطر' : 'Delete this slot'}
                      >
                        <Trash2 className="h-4 w-4 shrink-0" />
                      </button>

                    </div>
                  );
                })}
              </div>

              {/* Seamless instruction helper card inside form */}
              <p className="text-[10px] text-slate-450 leading-relaxed italic bg-white/60 p-2 rounded border border-slate-150 border-dashed text-start">
                💡 {language === 'ar' 
                  ? 'بمجرد كتابة الحرف الأول من دواءك المزمن، ستقوم البوابة تلقائياً بتوليد خانة إدخال للدواء التالي خطوة بخطوة لمساعدتك على الإرسال المتعدد بكبسة زر واحدة.' 
                  : 'Start typing the chronic medicine name. The form automatically expands with optional secondary rows instantly as you type.'}
              </p>

            </div>

            {/* Priors - Urgency Level */}
            <div className="space-y-1 text-start">
              <label className="text-[10px] font-bold uppercase text-slate-500 block">
                {language === 'ar' ? 'مستوى أهمية الطلب اللوجستي' : 'Prescription Delivery Urgency'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['standard', 'high', 'urgent'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`py-2 text-[10px] sm:text-xs border rounded-md uppercase tracking-wider font-extrabold transition-all cursor-pointer ${
                      priority === p 
                        ? 'bg-[#131921] border-[#131921] text-[#febd69] shadow-sm' 
                        : 'border-slate-200 text-slate-550 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags Selection Component */}
            <div className="space-y-1 text-start">
              <label className="text-[10px] font-bold uppercase text-slate-500 block">
                {language === 'ar' ? 'تصنيف الطلب (الوسوم)' : 'Medication Tags / Classification'}
              </label>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Urgent', 'Routine', 'Maintenance'].map((t) => {
                  const isSelected = selectedTags.includes(t);
                  let activeStyle = '';
                  if (t === 'Urgent') activeStyle = 'bg-rose-100 text-rose-800 border-rose-300 ring-2 ring-rose-305';
                  else if (t === 'Routine') activeStyle = 'bg-blue-100 text-blue-805 border-blue-300 ring-2 ring-blue-305';
                  else if (t === 'Maintenance') activeStyle = 'bg-emerald-100 text-emerald-805 border-emerald-300 ring-2 ring-emerald-305';

                  const labelAr: Record<string, string> = {
                    'Urgent': 'مستعجل (Urgent)',
                    'Routine': 'روتيني (Routine)',
                    'Maintenance': 'دواء مستمر (Maintenance)'
                  };

                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        if (isSelected) {
                          setSelectedTags(selectedTags.filter(x => x !== t));
                        } else {
                          setSelectedTags([...selectedTags, t]);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                        isSelected 
                          ? activeStyle 
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
                      <span>{language === 'ar' ? labelAr[t] : t}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clinical Reason and Medical History Justification */}
            <div className="space-y-1 text-start">
              <label className="text-[10px] font-bold uppercase text-slate-500 block">
                {language === 'ar' ? 'التفاصيل السريرية والتشخيص (لماذا تحتاجه كحالة مزمنة مصاحبة؟)' : 'Clinical Justification & Relatives Care Details'}
              </label>
              <textarea
                required
                rows={3}
                placeholder={language === 'ar' ? 'يرجى تقديم مبرر طبي مختصر يعلل الحاجة وصرف الدواء نيابة عن قريب العائلة...' : 'Please specify brief medical history, previous diagnostics, and relative prescription status justification...'}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full p-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-250 text-slate-800 rounded focus:outline-hidden focus:border-[#e47911] resize-none font-sans font-medium"
              />
              {errors.reason && <span className="text-[10px] font-semibold text-[#CC0C39] block mt-0.5">{errors.reason}</span>}
            </div>

            {/* Amazon Yellow Confirm Button */}
            <button
              type="submit"
              className="w-full py-3 bg-[#f0c14b] hover:bg-[#edd085] text-slate-900 border border-[#a88734] font-bold text-xs uppercase tracking-widest rounded-md cursor-pointer shadow-3xs transition-all active:scale-99"
            >
              {language === 'ar' ? 'تأكيد وصرف أدوية الأقارب معاً' : 'Verify & Send Relative Medicines Requests'}
            </button>

          </form>
        </div>
      )}

      {/* Active request tracking list */}
      <div className="space-y-4">
        <h4 className="text-slate-850 font-bold text-sm tracking-tight flex items-center justify-between">
          <span>Active Request Pipeline & Status Tracking ({requests.length})</span>
          <span className="text-[10px] font-bold uppercase text-slate-400">Updates live</span>
        </h4>

        {requests.map((req) => {
          // Status Index:
          // 1: review (pending_review, approved_by_reviewer, rejected_by_reviewer)
          // 2: pharmacy (dispensed_by_pharmacy)
          // 3: prep_hub (prepared_by_prep_manager)
          // 4: coordinator (received_by_coordinator)
          // 5: completed (completed)
          const steps: { label: string; done: boolean; color: string }[] = [
            { 
              label: 'Medical Review', 
              done: req.status !== 'pending_review' && req.status !== 'rejected_by_reviewer',
              color: req.status === 'rejected_by_reviewer' ? 'text-rose-500 font-bold line-through' : ''
            },
            { 
              label: 'Apothecary Lab', 
              done: req.status !== 'pending_review' && req.status !== 'approved_by_reviewer' && req.status !== 'rejected_by_reviewer' ,
              color: ''
            },
            { 
              label: 'Packing Center', 
              done: req.status === 'prepared_by_prep_manager' || req.status === 'received_by_coordinator' || req.status === 'completed',
              color: ''
            },
            { 
              label: 'On-Ground Courier', 
              done: req.status === 'received_by_coordinator' || req.status === 'completed',
              color: ''
            },
            { 
              label: 'Handover complete', 
              done: req.status === 'completed',
              color: ''
            }
          ];

          return (
            <div key={req.id} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
              
              {/* Summary brief header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono font-bold text-slate-400 block pb-0.5">REQUEST CODE: {req.id}</span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h5 className="font-bold text-slate-900 text-sm sm:text-base leading-tight">{req.medicationName}</h5>
                    <span className="text-[10px] font-bold text-teal-800 bg-teal-50 border border-teal-100 px-1.5 py-0.5 rounded">
                      {req.dosage}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium pt-0.5">
                    For patient: <strong className="text-slate-800">{req.recipientName}</strong> (Family relationship: {req.relationship})
                  </p>
                  {req.tags && req.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {req.tags.map((tg) => {
                        let badgeColor = "bg-slate-100 text-slate-700 border-slate-200";
                        if (tg === 'Urgent') badgeColor = "bg-rose-50 text-rose-700 border-rose-200 font-extrabold";
                        else if (tg === 'Routine') badgeColor = "bg-blue-50 text-blue-700 border-blue-200 font-extrabold";
                        else if (tg === 'Maintenance') badgeColor = "bg-emerald-50 text-emerald-700 border-emerald-200 font-extrabold";
                        return (
                          <span key={tg} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] border ${badgeColor}`}>
                            <span className="h-1 w-1 rounded-full bg-current"></span>
                            {tg}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1.5 rounded-xl uppercase tracking-wider font-bold text-[10px] border shadow-2xs ${
                    req.status === 'completed' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-205'
                      : req.status === 'rejected_by_reviewer'
                      ? 'bg-rose-50 text-rose-700 border-rose-205'
                      : 'bg-amber-50 text-amber-700 border-amber-205 animate-pulse'
                  }`}>
                    {req.status === 'completed' ? 'Delivered' : req.status.replace(/_/g, ' ')}
                  </span>

                  <button
                    onClick={() => {
                      setExpandedTimelineId(expandedTimelineId === req.id ? null : req.id);
                    }}
                    className={`p-1 px-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                      expandedTimelineId === req.id 
                        ? 'bg-teal-600 text-white border-teal-605 shadow-2xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    {expandedTimelineId === req.id 
                      ? (language === 'ar' ? 'إخفاء السجل' : 'Hide Timeline')
                      : (language === 'ar' ? 'تتبع الخطوات' : 'Track History')
                    }
                  </button>

                  <button
                    onClick={() => {
                      setRelationship(req.relationship);
                      setRecipientName(req.recipientName);
                      // Set chronic meds to this duplicated medicine specifically
                      setMedications([{ id: Math.random().toString(), name: req.medicationName, dosage: req.dosage }]);
                      setReason(req.reason);
                      setPriority(req.priority || 'standard');
                      setShowForm(true);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-1 px-2.5 bg-[#f0c14b] text-[#111] hover:bg-[#edd085] rounded text-xs font-bold border border-[#a88734] transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1 shadow-3xs"
                    title={language === 'ar' ? 'تكرار هذا الطلب الطبي' : 'Duplicate medication details for recurring prescription'}
                  >
                    <Copy className="h-3/5 w-3/5 shrink-0 text-[#111]" />
                    <span>{language === 'ar' ? 'تكرار' : 'Duplicate'}</span>
                  </button>

                  <button
                    onClick={() => onDeleteRequest(req.id)}
                    className="p-1 px-2 text-rose-600 hover:bg-rose-50 rounded text-xs font-bold border border-rose-100 transition-colors cursor-pointer shrink-0"
                    title="Withdraw Wellness request"
                  >
                    {language === 'ar' ? 'سحب الطلب' : 'Withdraw'}
                  </button>
                </div>
              </div>

              {/* Horizontal Pipeline Steps visualizer */}
              <div className="pt-2">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {steps.map((st, sidx) => (
                    <div 
                      key={sidx} 
                      className={`p-2.5 rounded-xl border flex flex-row md:flex-col items-center gap-2.5 md:text-center transition-all ${
                        st.done 
                          ? 'bg-teal-50/20 border-teal-205 text-slate-800 font-bold shadow-3xs' 
                          : 'bg-slate-50 border-slate-201 text-slate-400'
                      }`}
                    >
                      {st.done ? (
                        <CheckCircle className="h-5 w-5 text-teal-650 shrink-0" />
                      ) : (
                        <span className="h-5 w-5 rounded-full bg-slate-200 text-slate-550 font-bold text-[10px] flex items-center justify-center shrink-0">
                          {sidx + 1}
                        </span>
                      )}
                      
                      <div className="text-left md:text-center">
                        <span className="block text-[10px] uppercase font-bold text-slate-400 leading-tight">Stage {sidx + 1}</span>
                        <span className={`text-[11px] block text-slate-700 leading-tight mt-0.5 ${st.color}`}>{st.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinic Notes overlay if present */}
              {req.notes && (
                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-150 text-[11px] text-slate-550 leading-relaxed font-sans">
                  <span className="block font-bold text-slate-400 text-[9px] uppercase tracking-wider mb-0.5">Clinical Dispensation Notes:</span>
                  "{req.notes}"
                </div>
              )}

              {/* Visual timeline component (Collapsible) */}
              {expandedTimelineId === req.id && (
                <div className="pt-3 border-t border-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
                  <RequestTimeline request={req} logs={logs} language={language} />
                </div>
              )}

            </div>
          );
        })}

        {requests.length === 0 && (
          <div className="p-16 text-center text-slate-400 italic text-xs space-y-1.5 bg-white border border-slate-200 rounded-3xl">
            <HeartPulse className="h-9 w-9 text-slate-300 mx-auto" />
            <span className="font-bold text-slate-700 not-italic block">No Wellness requests submitted</span>
            <p className="text-[11px] text-slate-450 mt-1 max-w-xs mx-auto">
              You do not currently have any active medicine delivery logs. Click "Submit Medication Request" in the top bar to initialize a dispatch.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

/* ========================================================================= */
/* SHARED AUDIT TRAIL VIEW & SIMULATED OUTBOX
/* ========================================================================= */
interface AuditTrailViewProps {
  logs: ActivityLog[];
  language: Language;
  emails?: MockEmail[];
  onClearEmails?: () => void;
  onViewEmailInModal?: (email: MockEmail) => void;
}

function AuditTrailView({ 
  logs, 
  language,
  emails = [],
  onClearEmails,
  onViewEmailInModal
}: AuditTrailViewProps) {
  const isAr = language === 'ar';
  
  const getLocalRole = (role: string) => {
    if (!isAr) return role.replace('_', ' ');
    const rolesMap: Record<string, string> = {
      'EMPLOYEE': 'موظف',
      'REVIEWER': 'مُراجع طبي',
      'PHARMACY_ADMIN': 'مسؤول صيدلاني',
      'PREP_MANAGER': 'مدير تحضير وتغليف الشحنات',
      'COMPANY_COORDINATOR': 'منسق تسليم الشحنات',
      'DATA_ENTRY': 'موظف إدخال البيانات',
      'PLATFORM_ADMIN': 'مسؤول المنصة العام'
    };
    return rolesMap[role] || role;
  };

  const getStatusBadgeStyle = (status: MedicationStatus) => {
    switch (status) {
      case 'pending_review':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'approved_by_reviewer':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'rejected_by_reviewer':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'dispensed_by_pharmacy':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'prepared_by_prep_manager':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'received_by_coordinator':
        return 'bg-violet-105 text-violet-800 border-violet-200';
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Top Description Panel Segment */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="text-start">
          <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
            {isAr ? 'مركز تدقيق المعاملات وإرسال الإشعارات والبريد' : 'Verification Ledger & SMTP Notification Outbox'}
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-sans">
            {isAr
              ? 'تتبع سلسلة السجلات التوقيعية المعتمدة لـ HIPAA، وإشعار الموظفين تلقائياً بالبريد الإلكتروني عند تغير حالة الطلبات.'
              : 'Audit active HIPAA compliance pipelines, view cryptographic ledger seals, and inspect real-time mock SMTP automated emails dispatched on status modifications.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-bold text-teal-800 bg-teal-50 border border-teal-100 px-3 py-1 rounded-md tracking-wider font-mono">
            {isAr ? 'السجلات:' : 'Logs:'} {logs.length}
          </span>
          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-3 py-1 rounded-md tracking-wider font-mono">
            {isAr ? 'البريد الصادر:' : 'Outbox:'} {emails.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* COLUMN 1: Cryptographic HIPAA Compliance System Ledger */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-800 text-xs sm:text-sm text-start uppercase tracking-wider flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-teal-600"></span>
              {isAr ? 'سجل التدقيق والتوقيع الرقمي الآمن' : 'Secured Architectural Log-Ledger'}
            </h4>
            <span className="text-[9px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded font-black">ISO_27001</span>
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-inner font-mono text-[11px] border border-slate-850 max-h-148 min-h-[450px] overflow-y-auto overflow-x-hidden space-y-3 select-text text-start flex-grow">
            <div className="border-b border-slate-800 pb-2 text-[10px] text-slate-505 font-bold uppercase tracking-widest flex items-center justify-between">
              <span>{isAr ? 'مؤشر سجل النظام' : 'SysLog Index'}</span>
              <span>{isAr ? 'موافقة وتوقيع التشفير SHA256' : 'Crypto Sign-off SHA256'}</span>
            </div>

            {logs.map((log) => (
              <div key={log.id} className="p-3 bg-slate-950/40 border border-slate-800/60 rounded-xl space-y-1 leading-relaxed hover:bg-slate-950/80 transition-colors">
                
                <div className="flex flex-wrap items-center justify-between gap-y-1 pb-1 border-b border-slate-800/20 text-[10px]">
                  <div className="flex items-center gap-2">
                    <span className="text-teal-400 font-extrabold">[{log.id}]</span>
                    <span className="text-slate-500 bg-slate-900 rounded px-1">{log.timestamp}</span>
                  </div>
                  <span className="text-slate-450 uppercase font-black text-[9px] tracking-wide">
                    {isAr ? 'دور الجهة المعتمدة:' : 'ActorRole:'} {getLocalRole(log.actorRole)}
                  </span>
                </div>

                <p className="text-slate-250 mt-1">
                  {isAr ? 'الإجراء:' : 'Action:'} <strong className="text-white text-xs font-mono">{log.action}</strong>
                </p>

                <p className="text-slate-350">
                  {isAr ? 'التفاصيل:' : 'Details:'} <span className="text-[#febd69] font-medium">{log.details}</span>
                </p>

                <p className="text-[10px] text-slate-500 italic mt-1 font-sans">
                  {isAr ? 'المرجع التوقيعي للمصادقة:' : 'Signatory signature reference:'} <strong className="font-mono text-slate-400">{log.actorName}</strong>
                </p>
              </div>
            ))}

            {logs.length === 0 && (
              <div className="py-24 text-center text-slate-500 italic">
                {isAr ? 'لا توجد سجلات بعد في الدورة الحالية.' : 'No activity logs recorded under active session.'}
              </div>
            )}
          </div>
        </div>

        {/* COLUMN 2: Simulated SMTP Automated Email Notifications Outbox */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-800 text-xs sm:text-sm text-start uppercase tracking-wider flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
              {isAr ? 'علبة الصادر لبريد الموظفين التلقائي' : 'Employee Dispatched Email Logs'}
            </h4>
            
            {emails.length > 0 && onClearEmails && (
              <button
                onClick={onClearEmails}
                className="text-[9px] bg-white border border-slate-200 text-rose-600 font-bold px-2 py-1 rounded hover:bg-rose-50 transition-colors uppercase cursor-pointer shrink-0 font-mono"
              >
                {isAr ? 'مسح علبة الصادر' : 'Clear Outbox'}
              </button>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-inner p-5 max-h-148 min-h-[450px] overflow-y-auto space-y-4 text-start flex-grow">
            
            {emails.map((email) => (
              <div 
                key={email.id} 
                className="bg-slate-50 hover:bg-slate-100 p-4 rounded-2xl border border-slate-205 transition-all space-y-2.5"
              >
                {/* Envelope status and header info */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-200/60 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-amber-100 text-amber-700 rounded-xl shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-slate-400 block font-mono font-bold">{email.id} • {new Date(email.timestamp).toLocaleTimeString()}</span>
                      <h5 className="text-xs font-black text-slate-850 truncate">To: {email.recipientName}</h5>
                    </div>
                  </div>

                  <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 border rounded-full ${getStatusBadgeStyle(email.newStatus)}`}>
                    {email.newStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                {/* Email visual details */}
                <div className="text-xs space-y-1 leading-relaxed">
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="text-slate-400 uppercase font-mono text-[9px] font-bold">Email Address:</span>
                    <strong className="text-teal-800 font-mono">&lt;{email.recipientEmail}&gt;</strong>
                  </div>
                  <div className="flex items-start gap-1.5 pt-0.5">
                    <span className="text-slate-400 uppercase font-mono text-[9px] font-bold shrink-0 mt-0.5">Subject:</span>
                    <p className="text-slate-700 font-bold text-[11px] leading-snug">{email.subject}</p>
                  </div>
                  <p className="text-[10px] text-slate-500 italic bg-white border border-slate-200 p-2.5 rounded-xl truncate mt-1">
                    "{email.statusText}"
                  </p>
                </div>

                {/* Button to view the beautifully formatted template */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[9px] text-emerald-700 font-bold font-mono tracking-tight flex items-center gap-1">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span>
                    SMTP_SUCCESS_HANDSHAKE
                  </span>

                  {onViewEmailInModal && (
                    <button
                      onClick={() => onViewEmailInModal(email)}
                      className="text-[10px] bg-slate-900 text-white font-bold hover:bg-slate-800 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer font-sans"
                    >
                      <Eye className="h-3.5 w-3.5 text-amber-400" />
                      <span>{isAr ? 'عرض البريد الكامل' : 'Open Styled Mail'}</span>
                    </button>
                  )}
                </div>

              </div>
            ))}

            {emails.length === 0 && (
              <div className="py-24 text-center text-slate-400 italic text-xs space-y-2 max-w-xs mx-auto">
                <Send className="h-8 w-8 text-slate-350 mx-auto animate-bounce" />
                <span className="font-bold text-slate-650 not-italic block">{isAr ? 'لا توجد رسائل بريد في علبة الصادر حالياً' : 'No Simulated Dispatches Outbox Empty'}</span>
                <p className="text-[10px] text-slate-450 leading-relaxed font-sans mt-1">
                  {isAr 
                    ? 'عندما تقوم اللجنة الطبية أو الصيدلي أو منسق التسليم بتحديث حالة أي طلب دواء، سيقوم النظام تلقائياً بإصدار وتصنيف وثيقة بريد إلكتروني محاكاة وإرسالها للمستفيد.'
                    : 'When you take status actions across any of the portal views (approvals, packaging, physical handovers), an email notification will compile here instantly.'}
                </p>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
