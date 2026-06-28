import { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { 
  BarChart3, 
  Inbox, 
  CheckCircle2, 
  XCircle, 
  ChevronDown, 
  ChevronUp,
  Activity,
  Award
} from 'lucide-react';
import { MedicationRequest } from '../types';
import { Language } from '../locales';

interface DashboardSummaryProps {
  requests: MedicationRequest[];
  language: Language;
}

export default function DashboardSummary({ requests, language }: DashboardSummaryProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const isAr = language === 'ar';

  // Categorize statuses
  const pendingCount = requests.filter(r => r.status === 'pending_review').length;
  
  const approvedCount = requests.filter(r => 
    r.status === 'approved_by_reviewer' || 
    r.status === 'dispensed_by_pharmacy' || 
    r.status === 'prepared_by_prep_manager' || 
    r.status === 'received_by_coordinator' || 
    r.status === 'completed'
  ).length;

  const rejectedCount = requests.filter(r => r.status === 'rejected_by_reviewer').length;
  
  const totalCount = requests.length;

  // Percentage Calculations
  const pendingPercent = totalCount > 0 ? Math.round((pendingCount / totalCount) * 100) : 0;
  const approvedPercent = totalCount > 0 ? Math.round((approvedCount / totalCount) * 100) : 0;
  const rejectedPercent = totalCount > 0 ? Math.round((rejectedCount / totalCount) * 100) : 0;

  // Localized dictionary
  const ui = {
    title: isAr ? 'لوحة مؤشرات الأداء وصرف الأدوية' : 'Medication Logistics Analytics',
    subtitle: isAr ? 'تحديث فوري لنسب وحالات الفرز والموافقات السريرية' : 'Real-time triage, clinical validations, and dispensation funnel metrics',
    pending: isAr ? 'طلب معلق قيد المراجعة' : 'Pending Review',
    approved: isAr ? 'طلب طبي معتمد' : 'Approved & Active',
    rejected: isAr ? 'طلب مستعبد / مرفوض' : 'Rejected',
    totalText: isAr ? 'إجمالي طلبات الصرف المستلمة' : 'Cumulative Dispensation Requests',
    ratio: isAr ? 'نسبة التمثيل' : 'Distribution',
    loading: isAr ? 'جاري رسم المؤشرات...' : 'Refreshing canvas indices...',
    collapse: isAr ? 'تصغير' : 'Collapse Dashboard',
    expand: isAr ? 'توسيع مؤشرات التحليل' : 'Expand Advanced Metrics',
    yAxisLabel: isAr ? 'المجموع' : 'RequestsCount',
    funnelEfficiency: isAr ? 'معدل كفاءة الصرف الطبي للمنشأة' : 'Facility Dispensation Funnel Efficiency',
    operationalRating: isAr ? 'جودة وتدفق العمل التشغيلي' : 'Operational Workflow Rating',
    operationalLabel: isAr ? 'كفاءة تشغيلية ممتازة' : 'Excellent Operational Flow'
  };

  // Recharts structured dataset
  const dataset = [
    {
      name: isAr ? 'معلق قيد الفرز' : 'Pending Triage',
      rawName: 'Pending',
      value: pendingCount,
      percentage: pendingPercent,
      color: '#e47911', // Amazon Dark Orange
      lightBg: 'bg-orange-50',
      lightBorder: 'border-orange-200',
      textColor: 'text-[#e47911]'
    },
    {
      name: isAr ? 'معتمد ومقبول' : 'Approved & Active',
      rawName: 'Approved',
      value: approvedCount,
      percentage: approvedPercent,
      color: '#007185', // Amazon Dark Teal-Blue
      lightBg: 'bg-teal-50',
      lightBorder: 'border-teal-200',
      textColor: 'text-[#007185]'
    },
    {
      name: isAr ? 'مستعبد / مرفوض' : 'Rejected',
      rawName: 'Rejected',
      value: rejectedCount,
      percentage: rejectedPercent,
      color: '#CC0C39', // Amazon Dark Red
      lightBg: 'bg-[#fdf0f0]',
      lightBorder: 'border-rose-250',
      textColor: 'text-[#CC0C39]'
    }
  ];

  // Custom tooltips styling
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#131921] border border-slate-700 text-white p-3 rounded shadow-md font-sans text-xs min-w-[200px] text-start">
          <p className="font-bold text-[#febd69] flex items-center gap-1.5 border-b border-[#232f3e] pb-1.5 mb-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: data.color }} />
            {data.name}
          </p>
          <div className="space-y-1">
            <p className="flex justify-between items-center text-slate-300">
              <span>{isAr ? 'عدد الطلبات:' : 'Request volume:'}</span>
              <span className="font-mono font-bold text-white text-sm">{data.value}</span>
            </p>
            <p className="flex justify-between items-center text-slate-300">
              <span>{isAr ? 'النسبة المئوية الحالية:' : 'Funnel Share:'}</span>
              <span className="font-mono font-bold text-[#FF9900]">{data.percentage}%</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  // Efficiency index estimate
  const resolvedCount = approvedCount + rejectedCount;
  const dispatchEfficiency = totalCount > 0 ? Math.round((approvedCount / totalCount) * 100) : 0;

  return (
    <div className="bg-white rounded-lg border border-slate-250 shadow-xs overflow-hidden transition-all duration-200" id="dashboard-requests-viz-summary">
      
      {/* Header section with toggle option */}
      <div className="p-4 bg-slate-50 border-b border-slate-150 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-start">
          <div className="p-2 bg-[#febd69]/10 text-[#e47911] rounded-md border border-[#febd69]/20">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight">{ui.title}</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">{ui.subtitle}</p>
          </div>
        </div>
        
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#f7f8fa] hover:bg-[#e7e9ec] border border-[#adb1b8] rounded-md text-xs font-bold text-slate-700 active:scale-95 transition-all cursor-pointer shadow-3xs"
        >
          {isCollapsed ? (
            <>
              <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
              <span>{ui.expand}</span>
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5 text-slate-500" />
              <span>{ui.collapse}</span>
            </>
          )}
        </button>
      </div>

      {!isCollapsed && (
        <div className="p-4 sm:p-5 space-y-6 animate-in fade-in zoom-in-95 duration-200">
          
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {dataset.map((cat, idx) => {
              const Icon = cat.rawName === 'Pending' ? Inbox : cat.rawName === 'Approved' ? CheckCircle2 : XCircle;
              return (
                <div 
                  key={idx} 
                  className={`bg-white p-4 rounded-lg border ${cat.lightBorder} hover:shadow-3xs transition-all flex items-start justify-between gap-4 text-start font-sans relative overflow-hidden`}
                >
                  <div className="space-y-1 z-10">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{cat.name}</span>
                    <div className="flex items-baseline gap-2">
                      <span className={`text-2xl font-black tracking-tight ${cat.textColor}`}>{cat.value}</span>
                      <span className="text-[11px] font-bold text-slate-450">/ {totalCount}</span>
                    </div>
                    
                    {/* Share percent indicators */}
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${cat.lightBg} ${cat.textColor}`}>
                        {cat.percentage}% {ui.ratio}
                      </span>
                    </div>
                  </div>
                  
                  <div className={`p-2 rounded-md ${cat.lightBg} ${cat.textColor} z-10 shrink-0`}>
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Absolute watermark background bars */}
                  <div className="absolute right-0 bottom-0 top-0 w-24 bg-gradient-to-l from-slate-50/50 to-transparent pointer-events-none" />
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Embedded Recharts Bar Chart inside a responsive container */}
            <div className="lg:col-span-7 bg-[#fbfcfd] border border-slate-205 rounded-lg p-3 sm:p-4 shadow-3xs">
              <div className="h-60 sm:h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={dataset}
                    margin={{
                      top: 15,
                      right: 15,
                      left: -20,
                      bottom: 0,
                    }}
                    barSize={32}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: '#4a5568', fontSize: 10, fontWeight: 600 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      tick={{ fill: '#4a5568', fontSize: 10, fontWeight: 'bold' }}
                      axisLine={false}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(254, 189, 105, 0.04)' }} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={1000}>
                      {dataset.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right side analytics explanation and summary detail funnels */}
            <div className="lg:col-span-5 space-y-4 text-start font-sans">
              
              {/* Funnel Efficiency Progress bar */}
              <div className="bg-[#131921] text-white rounded-lg border border-slate-800 p-4 space-y-3">
                <div className="flex items-center gap-1.55">
                  <Activity className="h-4 w-4 text-[#febd69]" />
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">{ui.funnelEfficiency}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-black text-white">{dispatchEfficiency}%</span>
                    <span className="text-[11px] text-[#febd69] font-bold">{ui.operationalLabel}</span>
                  </div>

                  {/* HTML percentage bar */}
                  <div className="w-full bg-[#232f3e] h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-[#febd69] to-[#ff9900] h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${dispatchEfficiency}%` }}
                    />
                  </div>
                </div>

                <p className="text-[10px] text-slate-350 leading-relaxed">
                  {isAr 
                    ? 'نسبة الموثوقية تحسب تلقائياً من إجمالي الحالات المقبولة الطبية قياساً بالتدفق العام الوارد.'
                    : 'The coverage efficiency coefficient is automatically recalculated from cumulative registered system logs.'
                  }
                </p>
              </div>

              {/* Quick statistics checklist */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-700 font-bold text-xs">
                  <Award className="h-4 w-4 text-[#e47911] shrink-0" />
                  <span>{ui.operationalRating}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 font-sans">
                  <div className="bg-[#fcfcfc] px-3 py-3 rounded-lg border border-slate-200">
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">{isAr ? 'الإجمالي العام' : 'Database Volume'}</span>
                    <strong className="text-slate-800 text-sm font-extrabold mt-1 block font-mono">{totalCount}</strong>
                  </div>
                  <div className="bg-[#fcfcfc] px-3 py-3 rounded-lg border border-slate-200">
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">{isAr ? 'الحالات المكتفية' : 'Closed Resolved'}</span>
                    <strong className="text-slate-800 text-sm font-extrabold mt-1 block font-mono">{resolvedCount}</strong>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
