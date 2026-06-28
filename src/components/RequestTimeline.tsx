import { useState } from 'react';
import { 
  FileText, 
  FileCheck2, 
  FileX2, 
  Beaker, 
  PackageCheck, 
  Truck, 
  Clock, 
  User, 
  Shield, 
  History,
  Activity
} from 'lucide-react';
import { MedicationRequest, ActivityLog } from '../types';
import { Language } from '../locales';

interface RequestTimelineProps {
  request: MedicationRequest;
  logs: ActivityLog[];
  language: Language;
}

export default function RequestTimeline({ request, logs, language }: RequestTimelineProps) {
  const [showFullLogs, setShowFullLogs] = useState(false);
  const isAr = language === 'ar';

  // Filter logs pertaining ONLY to this request
  const requestLogs = logs
    .filter(log => log.requestId === request.id)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Define steps for mapping
  // A helper function to check which stages are completed
  const getStageStatus = (stageIndex: number): 'completed' | 'active' | 'pending' | 'rejected' => {
    const status = request.status;
    
    if (status === 'rejected_by_reviewer') {
      if (stageIndex === 0) return 'completed';
      if (stageIndex === 1) return 'rejected';
      return 'pending';
    }

    switch (stageIndex) {
      case 0: // Requested
        return 'completed';
        
      case 1: // Medical Review
        if (status === 'pending_review') return 'active';
        return 'completed'; // Approved or beyond
        
      case 2: // Pharmacy Dispensing
        if (status === 'approved_by_reviewer') return 'active';
        if (status === 'pending_review') return 'pending';
        return 'completed';
        
      case 3: // Dispatch Packaging
        if (status === 'dispensed_by_pharmacy') return 'active';
        if (status === 'pending_review' || status === 'approved_by_reviewer') return 'pending';
        return 'completed';
        
      case 4: // Final Handover
        if (status === 'prepared_by_prep_manager' || status === 'received_by_coordinator') return 'active';
        if (status === 'completed') return 'completed';
        return 'pending';
        
      default:
        return 'pending';
    }
  };

  const getRoleLabel = (role: string) => {
    if (!isAr) return role.replace(/_/g, ' ');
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

  const getActionLabel = (action: string) => {
    if (!isAr) return action.replace(/_/g, ' ');
    const actionsMap: Record<string, string> = {
      'SUBMIT_REQUEST': 'تقديم الطلب',
      'APPROVE_CLINCAL': 'اعتماد سريري',
      'REJECT_CLINICAL': 'استبعاد سريري',
      'DISPENSE_CHEMICAL': 'صرف الدواء',
      'PREPARE_MEDICATION': 'تجهيز الشحنة وتغليفها',
      'RECEIVE_FOR_LOGISTICS': 'استلام خدمات لوجستية',
      'WITHDRAW_REQUEST': 'سحب الطلب',
      'ADMIN_FORCE_STATUS': 'تعديل الحالة من الإدارة'
    };
    return actionsMap[action] || action;
  };

  const steps = [
    {
      title: isAr ? 'إنشاء الطلب وتقديمه' : 'Request Originated',
      desc: isAr ? 'تم تسجيل الطلب في النظام' : 'Registered on pipeline',
      icon: FileText,
      color: 'teal'
    },
    {
      title: isAr ? 'المراجعة والتدقيق الطبي' : 'Clinical Medical Evaluation',
      desc: request.status === 'rejected_by_reviewer' 
        ? (isAr ? 'تم استبعاد الطلب طبياً' : 'Rejected by Triage') 
        : (request.status === 'pending_review' 
            ? (isAr ? 'قيد التدقيق والفرز الطبي' : 'Awaiting credentials evaluation') 
            : (isAr ? 'تم التحقق والاعتماد الطبي' : 'Medically certified & approved')),
      icon: request.status === 'rejected_by_reviewer' ? FileX2 : FileCheck2,
      color: request.status === 'rejected_by_reviewer' ? 'rose' : 'blue'
    },
    {
      title: isAr ? 'الصيدلية / تركيب الدواء' : 'Apothecary Dispensation',
      desc: isAr ? 'مراجعة التركيب والجرعة الكيميائية' : 'Pharmacological validation',
      icon: Beaker,
      color: 'purple'
    },
    {
      title: isAr ? 'التعبئة ومراقبة الجودة' : 'Safety Seal & Packaging',
      desc: isAr ? 'إغلاق حراري آمن وملصقات الجودة' : 'Safety labels & dispatch boxing',
      icon: PackageCheck,
      color: 'emerald'
    },
    {
      title: isAr ? 'التوزيع والتسليم الميداني' : 'Handoff Completeness',
      desc: isAr ? 'تسليم مباشر وتوقيع المستلم' : 'Courier delivery & signature',
      icon: Truck,
      color: 'sky'
    }
  ];

  return (
    <div className="bg-slate-50/70 border border-slate-200/90 rounded-2xl p-5 md:p-6 space-y-6 text-start" id={`request-timeline-${request.id}`}>
      
      {/* Title block */}
      <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
        <div className="flex items-center gap-2">
          <History className="h-4.5 w-4.5 text-teal-600" />
          <h4 className="font-bold text-slate-800 text-sm tracking-tight">
            {isAr ? 'سجل تتبع الخطوات والامتثال الطبي' : 'Operational Status Timeline & Milestones'}
          </h4>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
          {request.id}
        </span>
      </div>

      {/* Visual Progress Steps Map (Horizontal on large screens, vertical list on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 md:gap-3">
        {steps.map((step, idx) => {
          const state = getStageStatus(idx);
          const IconComponent = step.icon;
          
          let cardBg = 'bg-white opacity-60 border-slate-200';
          let textColor = 'text-slate-400';
          let iconColor = 'text-slate-400 bg-slate-100';
          let badgeText = isAr ? 'قيد الانتظار' : 'Pending';
          let badgeBg = 'bg-slate-100 text-slate-400';

          if (state === 'completed') {
            cardBg = 'bg-white border-teal-200 shadow-3xs';
            textColor = 'text-slate-800';
            iconColor = 'text-white bg-teal-500';
            badgeText = isAr ? 'مكتمل' : 'Completed';
            badgeBg = 'bg-teal-50 border border-teal-100 text-teal-700';
          } else if (state === 'active') {
            cardBg = 'bg-teal-50/10 border-teal-400 ring-2 ring-teal-500/10';
            textColor = 'text-slate-900 font-bold';
            iconColor = 'text-teal-600 bg-teal-100 animate-pulse';
            badgeText = isAr ? 'جاري المعالجة' : 'Active Phase';
            badgeBg = 'bg-amber-100 text-amber-800 border border-amber-200 animate-pulse';
          } else if (state === 'rejected') {
            cardBg = 'bg-rose-50/20 border-rose-300';
            textColor = 'text-rose-900 font-bold';
            iconColor = 'text-white bg-rose-500';
            badgeText = isAr ? 'مستبعد' : 'Rejected';
            badgeBg = 'bg-rose-100 text-rose-805 border border-rose-100';
          }

          return (
            <div 
              key={idx} 
              className={`p-3.5 rounded-xl border flex flex-row md:flex-col items-center md:items-stretch justify-between gap-3 md:justify-start transition-all duration-200 ${cardBg}`}
            >
              <div className="flex md:flex-col items-center md:items-start gap-2.5 md:gap-2 text-start">
                <div className={`p-1.5 rounded-lg shrink-0 ${iconColor}`}>
                  <IconComponent className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    {isAr ? `المرحلة ${idx + 1}` : `Phase 0${idx + 1}`}
                  </span>
                  <p className={`text-xs leading-snug font-bold ${textColor}`}>{step.title}</p>
                  <span className="block text-[10px] text-slate-450 font-normal leading-tight hidden md:block">
                    {step.desc}
                  </span>
                </div>
              </div>

              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${badgeBg}`}>
                {badgeText}
              </span>
            </div>
          );
        })}
      </div>

      {/* Audit Logs Sub-timeline section */}
      <div className="space-y-3.5 pt-4 border-t border-slate-205">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-slate-500" />
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              {isAr ? 'تفاصيل سجل الأنشطة والامتثال' : 'Verification Log Audit Trail'}
            </span>
          </div>
          
          {requestLogs.length > 2 && (
            <button
              onClick={() => setShowFullLogs(!showFullLogs)}
              className="text-[10px] font-black text-teal-600 hover:text-teal-850 cursor-pointer transition-colors"
            >
              {showFullLogs 
                ? (isAr ? 'عرض أقل' : 'Show Less') 
                : (isAr ? `عرض الكل (${requestLogs.length})` : `Show All Logs (${requestLogs.length})`)
              }
            </button>
          )}
        </div>

        <div className="space-y-3 pl-2 sm:pl-3 relative border-l-2 border-slate-200 text-xs">
          {(showFullLogs ? requestLogs : requestLogs.slice(0, 2)).map((log) => {
            return (
              <div key={log.id} className="relative pl-5 pb-1 group animate-in slide-in-from-left duration-200">
                {/* Custom dot icon */}
                <div className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-teal-500 bg-white group-hover:bg-teal-500 transition-colors" />
                
                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-3xs space-y-1.5 hover:shadow-2xs transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[10px]">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-mono text-slate-400 font-bold bg-slate-50 border border-slate-150 px-1 py-0.5 rounded">
                        {log.id}
                      </span>
                      <span className="font-bold text-teal-700 uppercase">
                        {getActionLabel(log.action)}
                      </span>
                    </div>

                    <div className="text-slate-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                  </div>

                  <p className="text-slate-700 leading-normal font-sans font-medium text-xs">
                    {log.details}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-50 text-[10px] text-slate-500">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3 text-slate-450" />
                      <strong>{log.actorName}</strong>
                      <span className="text-slate-400 font-mono">({getRoleLabel(log.actorRole)})</span>
                    </div>

                    <div className="flex items-center gap-0.5 text-slate-400">
                      <Shield className="h-3 w-3 text-teal-605" />
                      <span className="font-semibold uppercase tracking-wider text-[8px]">{isAr ? 'موصى به' : 'HIPAA Audit Verified'}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {requestLogs.length === 0 && (
            <div className="p-4 text-center bg-white border border-slate-150 rounded-xl text-slate-400 italic font-medium">
              {isAr ? 'لم يتم تسجيل إجراءات في النظام بعد.' : 'No audit trail logs cataloged for this file yet.'}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
