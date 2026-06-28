import { 
  Clock, 
  PackageCheck, 
  Truck, 
  FileText,
  ArrowUpRight
} from 'lucide-react';
import { MedicationRequest } from '../types';
import { Language } from '../locales';

interface StatsCardsProps {
  requests: MedicationRequest[];
  language: Language;
}

export default function StatsCards({ requests, language }: StatsCardsProps) {
  const isAr = language === 'ar';

  // Statistics calculation
  const pendingRequests = requests.filter(r => r.status === 'pending_review');
  const pendingCount = pendingRequests.length;

  const deliveredRequests = requests.filter(r => r.status === 'completed');
  const deliveredCount = deliveredRequests.length;

  const inProgressStatuses = [
    'approved_by_reviewer', 
    'dispensed_by_pharmacy', 
    'prepared_by_prep_manager', 
    'received_by_coordinator'
  ];
  const inProgressCount = requests.filter(r => inProgressStatuses.includes(r.status)).length;
  
  const totalCount = requests.length;

  // Dictionary for display text
  const labels = {
    pendingTitle: isAr ? 'الطلبات المعلقة' : 'Pending Requests',
    pendingDesc: isAr ? 'بانتظار التدقيق والمراجعة' : 'Awaiting clinical review',
    pendingStatus: isAr ? 'مطلوب إجراء' : 'Needs Triage',

    deliveredTitle: isAr ? 'الشحنات المستلمة' : 'Recent Deliveries',
    deliveredDesc: isAr ? 'تم تسليمها بنجاح للمكاتب' : 'Arrived at employee desks',
    deliveredStatus: isAr ? 'مكتمل' : 'Fulfilled',

    progressTitle: isAr ? 'قيد التحضير والشحن' : 'Active Pipeline',
    progressDesc: isAr ? 'تغليف وصرف الشحنات النشطة' : 'In prep, dispensing or transit',
    progressStatus: isAr ? 'في الطريق' : 'Processing',

    totalTitle: isAr ? 'إجمالي الطلبات' : 'Total Requests',
    totalDesc: isAr ? 'حجم الفوائد المسجلة بالكامل' : 'Cumulative benefit requests',
    totalStatus: isAr ? 'نشط' : 'Active Logs'
  };

  const cardsData = [
    {
      id: 'pending-card',
      title: labels.pendingTitle,
      count: pendingCount,
      desc: labels.pendingDesc,
      statusLabel: labels.pendingStatus,
      icon: Clock,
      colorClass: 'text-amber-600 bg-amber-50/50 border-amber-200 hover:border-amber-400',
      iconBg: 'bg-amber-100/80 text-amber-650',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200/50',
      hasPulse: pendingCount > 0,
      gradientAccent: 'from-amber-200/10 via-amber-100/5 to-transparent'
    },
    {
      id: 'delivered-card',
      title: labels.deliveredTitle,
      count: deliveredCount,
      desc: labels.deliveredDesc,
      statusLabel: labels.deliveredStatus,
      icon: PackageCheck,
      colorClass: 'text-emerald-700 bg-emerald-50/50 border-emerald-205 hover:border-emerald-450',
      iconBg: 'bg-emerald-100 text-emerald-700',
      badgeClass: 'bg-emerald-100 text-emerald-850 border-emerald-200/55',
      hasPulse: false,
      gradientAccent: 'from-emerald-200/10 via-emerald-100/5 to-transparent'
    },
    {
      id: 'active-card',
      title: labels.progressTitle,
      count: inProgressCount,
      desc: labels.progressDesc,
      statusLabel: labels.progressStatus,
      icon: Truck,
      colorClass: 'text-blue-650 bg-blue-50/50 border-blue-200 hover:border-blue-400',
      iconBg: 'bg-blue-100 text-blue-650',
      badgeClass: 'bg-blue-150 text-blue-800 border-blue-200/50',
      hasPulse: inProgressCount > 0,
      gradientAccent: 'from-blue-200/10 via-blue-100/5 to-transparent'
    },
    {
      id: 'total-card',
      title: labels.totalTitle,
      count: totalCount,
      desc: labels.totalDesc,
      statusLabel: labels.totalStatus,
      icon: FileText,
      colorClass: 'text-slate-700 bg-slate-50 border-slate-200 hover:border-slate-350',
      iconBg: 'bg-slate-100 text-slate-750',
      badgeClass: 'bg-slate-100 text-slate-750 border-slate-200/55',
      hasPulse: false,
      gradientAccent: 'from-slate-200/10 via-slate-100/5 to-transparent'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full" id="dashboard-at-a-glance-summary-cards">
      {cardsData.map((card) => {
        const IconComponent = card.icon;
        return (
          <div
            key={card.id}
            id={card.id}
            className={`relative bg-white rounded-2xl border p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-3xs transition-all duration-300 hover:shadow-xs group hover:-translate-y-0.5 text-start ${card.colorClass}`}
          >
            {/* Absolute diagonal gradients for premium accentuation */}
            <div className={`absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-br ${card.gradientAccent} opacity-100 pointer-events-none transition-opacity duration-300 group-hover:opacity-100`} />
            
            <div className="relative z-10 space-y-3">
              {/* Top Row: Icon and Status Badge */}
              <div className="flex items-center justify-between">
                <div className={`p-2.5 rounded-xl ${card.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border font-sans ${card.badgeClass}`}>
                  {card.hasPulse && (
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current"></span>
                    </span>
                  )}
                  <span>{card.statusLabel}</span>
                </span>
              </div>

              {/* Middle Row: Large Counter */}
              <div className="space-y-1 pt-1.5">
                <span className="block text-[11px] font-extrabold text-slate-450 uppercase tracking-widest font-sans">
                  {card.title}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black tracking-tight font-mono text-slate-900 group-hover:text-black transition-colors duration-200">
                    {card.count}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {isAr ? 'طلب' : 'reqs'}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row: Helpful Description */}
            <div className="relative z-10 pt-4 mt-3 border-t border-slate-100/80 flex items-center justify-between text-[11px] text-slate-500 font-sans">
              <span className="truncate pr-1 group-hover:text-slate-700 transition-colors duration-200">
                {card.desc}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:text-slate-600 transition-all duration-300 translate-y-1 group-hover:translate-y-0" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
