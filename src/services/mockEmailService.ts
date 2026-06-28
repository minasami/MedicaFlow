import { MedicationRequest, MedicationStatus, MockEmail } from '../types';
import { GOOGLE_PROFILES } from '../data';

const STATUS_DESCRIPTIONS_EN: Record<MedicationStatus, string> = {
  pending_review: 'Submitted & awaiting medical assessment queue triage.',
  approved_by_reviewer: 'Approved by clinical reviews board. Requisition transferred for dispensary collection.',
  rejected_by_reviewer: 'Rejected & voided. The clinical reviewer indicated requirements were not met.',
  dispensed_by_pharmacy: 'Apothecary stock allocated. Medication package transferred to security-packing ops.',
  prepared_by_prep_manager: 'Package certified, custom-labeled, heat-sealed, and routed via central logistics.',
  received_by_coordinator: 'Package safely received by the regional delivery hub. Ready for collection.',
  completed: 'Dispensation completed. Package successfully handed over to and signed for by recipient.'
};

const STATUS_DESCRIPTIONS_AR: Record<MedicationStatus, string> = {
  pending_review: 'تم تقديم الطلب وهو بانتظار التقييم والمراجعة السريرية.',
  approved_by_reviewer: 'تمت الموافقة من اللجنة الطبية. تم إرسال الطلب للصيدلية لتخصيص الأدوية.',
  rejected_by_reviewer: 'تم رفض الطلب وإلغاؤه لعدم استيفاء الشروط المحددة من اللجنة الطبية.',
  dispensed_by_pharmacy: 'تم تخصيص الأدوية وتعبئتها بالصيدلية المركزية. تم نقل الشحنة لمركز التغليف الأمني.',
  prepared_by_prep_manager: 'تم فحص الشحنة، عنونتها، لحام كيس الأمان بالحرارة، وتوجيه الشحنة مع المندوب.',
  received_by_coordinator: 'وصلت الشحنة بسلام لمقر منسق التسليم بالمبنى الخاص بك، وهي جاهزة للاستلام.',
  completed: 'اكتملت عملية الصرف! تم تسليم الشحنة وتوقيع إثبات الاستلام بنجاح.'
};

export function getEmployeeEmail(employeeName: string): string {
  // First, see if matches in pre-registered profiles
  const matchingProfile = GOOGLE_PROFILES.find(
    (p) => p.name.toLowerCase().trim() === employeeName.toLowerCase().trim()
  );
  if (matchingProfile) {
    return matchingProfile.email;
  }
  
  // Also clean up generic demo names or inputs
  const cleaned = employeeName.replace(/[^a-zA-Z0-9 ]/g, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0].toLowerCase()}.${parts[1].toLowerCase()}@enterprise-benefits.com`;
  } else if (parts.length === 1 && parts[0].length > 0) {
    return `${parts[0].toLowerCase()}@enterprise-benefits.com`;
  }
  return 'benefits-beneficiary@enterprise-platform.com';
}

export function generateMockEmail(
  request: MedicationRequest,
  newStatus: MedicationStatus,
  notes?: string
): MockEmail {
  const recipientEmail = getEmployeeEmail(request.employeeName);
  const emailId = `MAIL-${Math.floor(100000 + Math.random() * 900000)}`;
  
  // Status badge or subtitle text
  const statusEn = STATUS_DESCRIPTIONS_EN[newStatus];
  const statusAr = STATUS_DESCRIPTIONS_AR[newStatus];

  // Subject line styling
  const subject = `[MedicaFlow] Status Notification: Request #${request.id} for ${request.medicationName} is now ${newStatus.replace(/_/g, ' ').toUpperCase()}`;

  const bodyEn = `
Dear ${request.employeeName},

This is an automated security notification regarding your MedicaFlow prescription dispensation file.

📋 FILE OVERVIEW
=========================================
• Benefit File ID: #${request.id}
• Intended Patient: ${request.recipientName} (${request.relationship})
• Medication Named: ${request.medicationName} (${request.dosage})
• Time of Event: ${new Date().toLocaleString('en-US')}
=========================================

🔔 NEW PIPELINE STATUS:
[${newStatus.toUpperCase()}]
➔ ${statusEn}

💬 OFFICER FEEDBACK & DISPENSARY REMARKS:
"${notes || 'No custom advisory left for this transition stage.'}"

What this means for you:
${getInstructionEn(newStatus)}

This is a transactional automated message sent under enterprise compliance metrics. Please direct any coverage questions to your corporate insurer.

Sincerely,
MedicaFlow Benefit Dispatcher
Enterprise Wellness Logistics
  `.trim();

  const bodyAr = `
عزيزنا الموظف ${request.employeeName}،

هذا إشعار أمني مؤتمت بخصوص حالة طلب صرف العلاج الطبي الخاص بك عبر منصة MedicaFlow.

📋 نظرة عامة على الملف:
=========================================
• رقم ملف الخدمة: #${request.id}
• المريض المستفيد: ${request.recipientName} (العلاقة: ${getRelationshipAr(request.relationship)})
• الدواء المكتوب: ${request.medicationName} (${request.dosage})
• وقت التحديث: ${new Date().toLocaleString('ar-EG')}
=========================================

🔔 حالة الطلب الجديدة الآن:
[${getArabicStatusLabel(newStatus)}]
➔ ${statusAr}

💬 ملاحظات وتوجيهات الفريق الطبي ومسؤولي الصرف:
"${notes || 'لا توجد ملاحظات إضافية مسجلة لهذه المرحلة.'}"

الإجراء المتوقع منك:
${getInstructionAr(newStatus)}

هذه رسالة مؤتمتة للنظام ولا تتطلب الرد المباشر. إذا كان لديك استفسار، يرجى مراجعة إدارة الموارد البشرية أو منسق التسليم بالمبنى الخاص بك.

مع تحيات،
ميديكا فلو دسباتشر | MedicaFlow Logistics
قسم الخدمات الصحية والعافية للموظفين
  `.trim();

  return {
    id: emailId,
    recipientEmail,
    recipientName: request.employeeName,
    subject,
    bodyEn,
    bodyAr,
    timestamp: new Date().toISOString(),
    medicationName: request.medicationName,
    newStatus,
    statusText: statusEn
  };
}

function getRelationshipAr(rel: string): string {
  const map: Record<string, string> = {
    'Self': 'الذات / الموظف نفسه',
    'Spouse': 'الزوج / الزوجة',
    'Child': 'الابن / الابنة',
    'Parent': 'الأب / الأم',
    'Other': 'قريب أخر مضاف'
  };
  return map[rel] || rel;
}

function getArabicStatusLabel(status: MedicationStatus): string {
  const map: Record<MedicationStatus, string> = {
    pending_review: 'قيد المراجعة الطبية',
    approved_by_reviewer: 'تمت الموافقة الطبية',
    rejected_by_reviewer: 'تم رفض الطلب',
    dispensed_by_pharmacy: 'تم صرف وتجهيز الدواء بالصيدلية',
    prepared_by_prep_manager: 'تم تغليف الشحنة وإرسالها بالحقيبة الأمنية',
    received_by_coordinator: 'وصلت الشحنة لمكتب المبنى الخاص بك',
    completed: 'تم تسليم الأدوية وإغلاق الملف'
  };
  return map[status] || status;
}

function getInstructionEn(status: MedicationStatus): string {
  switch (status) {
    case 'pending_review':
      return 'No action needed. Our review board is examining your submission. You will receive an update as soon as they decide.';
    case 'approved_by_reviewer':
      return 'Approved! The pharmacy team in the hospital is now allocating stock and packing your items.';
    case 'rejected_by_reviewer':
      return 'The request is voided. You can check the reviewer notes above for the rejection reason and re-submit with proper diagnostic papers if required.';
    case 'dispensed_by_pharmacy':
      return 'Stock has been checked and checked off by the pharmacist. It is now routing to the packing center.';
    case 'prepared_by_prep_manager':
      return 'Your prescription is securely sealed and has been given to the courier. It is currently traveling to your corporate building maildesk.';
    case 'received_by_coordinator':
      return 'ACTION REQUIRED: Your medication package is physically AT YOUR OFFICE desk of the Delivery Coordinator. Please visit the mail desk during business hours to collect your package.';
    case 'completed':
      return 'Received & certified. This file is now closed. Stay healthy!';
    default:
      return 'Please keep tracking on your MedicaFlow profile tracker.';
  }
}

function getInstructionAr(status: MedicationStatus): string {
  switch (status) {
    case 'pending_review':
      return 'لا يلزم أي إجراء منك حالياً. الملف بانتظار فحص اللجنة الطبية وصرف الميزانية.';
    case 'approved_by_reviewer':
      return 'تمت الموافقة السريرية بنجاح! يتم الآن نقل طلبك للصيدلية المركزية لتفريز العلاج وصك شهادة الصرف.';
    case 'rejected_by_reviewer':
      return 'تم إغلاق الملف بحالة رفض. يمكنك مراجعة ملاحظات الطبيب أعلاه لمعالجة الخطأ وإعادة تقديم الطلب بأوراق تشخيصية جديدة.';
    case 'dispensed_by_pharmacy':
      return 'تم فرز علاجك وتوقيع الصيدلي. يتم الآن توجيهه إلى قسم التحضير والتغليف لوضع الأختام الأمنية ولصاقات الخصوصية.';
    case 'prepared_by_prep_manager':
      return 'شحنتك جاهزة ومغلقة وتم تسليمها لسيارة النقل لتوصيلها إلى مبنى شركتك مباشرة.';
    case 'received_by_coordinator':
      return 'إجراء مطلوب منك: شحنتك الطبية جاهزة للاستلام الفوري الآن! يرجى التوجه لـ منسق الاستلام والتسليم الطعوم بمقر شركتك للحصول عليها.';
    case 'completed':
      return 'تم التسليم السريري للمستفيد وإغلاق المعاملة بنجاح. دمتم بعافية وصحة!';
    default:
      return 'يرجى متابعة التطورات من خلال صفحة التتبع بمنصة ميديكا فلو.';
  }
}
