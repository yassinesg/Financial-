
export interface Tool {
  id: string;
  nameEn: string;
  nameAr: string;
}

export interface CategorySuite {
  id: string;
  tools: Tool[];
}

export const CALCULATOR_DIRECTORY: CategorySuite[] = [
  {
    id: 'mortgage',
    tools: [
      { id: 'fixed-rate', nameEn: 'Fixed Rate Mortgage', nameAr: 'حاسبة القرض العقاري الثابت' },
      { id: 'arm', nameEn: 'Adjustable Rate (ARM)', nameAr: 'حاسبة القرض العقاري المرن' },
      { id: 'fha', nameEn: 'FHA Loan', nameAr: 'حاسبة القرض المدعوم' },
      { id: 'va', nameEn: 'VA Loan', nameAr: 'حاسبة قروض العسكريين' },
      { id: 'usda', nameEn: 'USDA Loan', nameAr: 'حاسبة القروض الريفية' },
      { id: 'jumbo', nameEn: 'Jumbo Loan', nameAr: 'حاسبة القروض الضخمة' },
      { id: 'cash-out', nameEn: 'Cash-out Refinance', nameAr: 'حاسبة إعادة التمويل النقدي' },
      { id: '15-vs-30', nameEn: '15 vs 30 Year Comparison', nameAr: 'حاسبة مقارنة القرض لـ 15 مقابل 30 سنة' },
      { id: 'interest-only', nameEn: 'Interest-Only Payments', nameAr: 'حاسبة دفعات الفائدة فقط' },
      { id: 'early-payoff', nameEn: 'Early Payoff', nameAr: 'حاسبة السداد المبكر' },
      { id: 'points', nameEn: 'Mortgage Points', nameAr: 'حاسبة نقاط الخصم العقاري' },
      { id: 'pmi', nameEn: 'Private Mortgage Insurance', nameAr: 'حاسبة التأمين العقاري الخاص' },
      { id: 'escrow', nameEn: 'Tax & Escrow', nameAr: 'حاسبة الضرائب والـ Escrow' },
      { id: 'rental-roi', nameEn: 'Rental ROI', nameAr: 'حاسبة العائد على الاستثمار العقاري' },
      { id: 'affordability', nameEn: 'Max Home Affordability', nameAr: 'حاسبة الحد الأقصى لسعر المنزل' },
      { id: 'closing-costs', nameEn: 'Closing Costs', nameAr: 'حاسبة تكاليف الإغلاق' },
      { id: 'bridge-loan', nameEn: 'Bridge Loan', nameAr: 'حاسبة القرض الجسري' },
      { id: 'reverse', nameEn: 'Reverse Mortgage', nameAr: 'حاسبة الرهن العقاري العكسي' },
      { id: 'maintenance', nameEn: 'Annual Maintenance Cost', nameAr: 'حاسبة تكلفة الصيانة السنوية للمنزل' },
    ]
  },
  {
    id: 'saas',
    tools: [
      { id: 'mrr', nameEn: 'Monthly Recurring Revenue (MRR)', nameAr: 'حاسبة الإيرادات المتكررة الشهرية' },
      { id: 'arr', nameEn: 'Annual Recurring Revenue (ARR)', nameAr: 'حاسبة الإيرادات المتكررة السنوية' },
      { id: 'churn', nameEn: 'Customer Churn Rate', nameAr: 'حاسبة معدل الارتداد' },
      { id: 'rev-churn', nameEn: 'Revenue Churn', nameAr: 'حاسبة الارتداد المالي' },
      { id: 'cac', nameEn: 'Customer Acquisition Cost (CAC)', nameAr: 'حاسبة تكلفة الاستحواذ على العميل' },
      { id: 'ltv', nameEn: 'Customer Lifetime Value (LTV)', nameAr: 'حاسبة القيمة الدائمة للعميل' },
      { id: 'payback', nameEn: 'CAC Payback Period', nameAr: 'حاسبة فترة استرداد الـ CAC' },
      { id: 'burn-rate', nameEn: 'Burn Rate', nameAr: 'حاسبة الـ Burn Rate' },
      { id: 'runway', nameEn: 'Runway', nameAr: 'حاسبة الـ Runway' },
      { id: 'arpu', nameEn: 'ARPU', nameAr: 'حاسبة الـ ARPU' },
      { id: 'magic-number', nameEn: 'Sales Efficiency (Magic Number)', nameAr: 'حاسبة كفاءة المبيعات' },
    ]
  },
  {
    id: 'ai',
    tools: [
      { id: 'gpt-4o', nameEn: 'GPT-4o Token Cost', nameAr: 'حاسبة تكلفة التوكنات لـ GPT-4o' },
      { id: 'claude', nameEn: 'Claude 3.5 Token Cost', nameAr: 'حاسبة تكلفة التوكنات لـ Claude 3.5' },
      { id: 'gemini', nameEn: 'Gemini 1.5 Token Cost', nameAr: 'حاسبة تكلفة التوكنات لـ Gemini 1.5' },
      { id: 'vram-inf', nameEn: 'VRAM for Inference', nameAr: 'حاسبة ذاكرة الـ VRAM المطلوبة للاستدلال' },
      { id: 'vram-train', nameEn: 'VRAM for Fine-tuning', nameAr: 'حاسبة ذاكرة الـ VRAM المطلوبة للتدريب' },
      { id: 'context', nameEn: 'Context Window Monitor', nameAr: 'حاسبة الـ Context Window' },
      { id: 'latency', nameEn: 'Latency per Token', nameAr: 'حاسبة زمن الاستجابة' },
      { id: 'throughput', nameEn: 'Requests per Second', nameAr: 'حاسبة الـ Throughput' },
      { id: 'rag-cost', nameEn: 'RAG Efficiency (Retrieval vs Gen)', nameAr: 'حاسبة كفاءة الـ RAG' },
    ]
  },
  {
    id: 'trading',
    tools: [
      { id: 'compound', nameEn: 'Compound Interest', nameAr: 'حاسبة الفائدة المركبة' },
      { id: 'dca', nameEn: 'Dollar Cost Averaging (DCA)', nameAr: 'حاسبة الـ Dollar Cost Averaging' },
      { id: 'stop-loss', nameEn: 'Stop Loss / Take Profit', nameAr: 'حاسبة الـ Stop Loss / Take Profit' },
      { id: 'position-size', nameEn: 'Position Sizing', nameAr: 'حاسبة الـ Position Sizing' },
      { id: 'risk-reward', nameEn: 'Risk/Reward Ratio', nameAr: 'حاسبة الـ Risk/Reward Ratio' },
      { id: 'margin-call', nameEn: 'Margin Call', nameAr: 'حاسبة الـ Margin Call' },
    ]
  },
  {
    id: 'fitness',
    tools: [
      { id: 'bmi-adv', nameEn: 'Advanced BMI', nameAr: 'حاسبة مؤشر كتلة الجسم المتقدمة' },
      { id: 'bmr', nameEn: 'Basal Metabolic Rate (BMR)', nameAr: 'حاسبة معدل الأيض الأساسي' },
      { id: 'tdee', nameEn: 'Total Daily Energy Expenditure (TDEE)', nameAr: 'حاسبة إجمالي الطاقة اليومية المستهلكة' },
      { id: 'macros', nameEn: 'Macro Split', nameAr: 'حاسبة تقسيم الماكروز' },
      { id: 'water', nameEn: 'Ideal Water Intake', nameAr: 'حاسبة كمية المياه اليومية المثالية' },
      { id: 'sleep', nameEn: 'Sleep Quality (Cycles)', nameAr: 'حاسبة جودة النوم' },
    ]
  },
  {
    id: 'logistics',
    tools: [
      { id: 'volumetric', nameEn: 'Volumetric Weight', nameAr: 'حاسبة الوزن الحجمي للشحن الجوي' },
      { id: 'lcl-fcl', nameEn: 'LCL vs FCL cost', nameAr: 'حاسبة تكلفة الحاوية' },
      { id: 'customs', nameEn: 'Customs Duties', nameAr: 'حاسبة رسوم الجمارك الصادرة والواردة' },
      { id: 'landed-cost', nameEn: 'Landed Cost', nameAr: 'حاسبة التكلفة النهائية للمنتج' },
    ]
  },
  {
    id: 'legal',
    tools: [
      { id: 'income-tax', nameEn: 'Progressive Income Tax', nameAr: 'حاسبة ضريبة الدخل التصاعدية' },
      { id: 'corp-tax', nameEn: 'Corporate Tax', nameAr: 'حاسبة ضريبة الشركات' },
      { id: 'cap-gains', nameEn: 'Capital Gains Tax', nameAr: 'حاسبة ضريبة الأرباح الرأسمالية' },
      { id: 'vat', nameEn: 'Sales Tax / VAT', nameAr: 'حاسبة ضريبة المبيعات/VAT' },
      { id: 'severance', nameEn: 'End of Service Gratuity', nameAr: 'حاسبة مكافأة نهاية الخدمة' },
    ]
  },
  {
    id: 'stock',
    tools: [
      { id: 'eps', nameEn: 'Earnings Per Share (EPS)', nameAr: 'حاسبة العائد على السهم' },
      { id: 'pe-ratio', nameEn: 'P/E Ratio', nameAr: 'حاسبة مكرر الربحية' },
      { id: 'pb-ratio', nameEn: 'P/B Ratio', nameAr: 'حاسبة القيمة الدفترية' },
      { id: 'div-yield', nameEn: 'Dividend Yield', nameAr: 'حاسبة التوزيعات النقدية' },
      { id: 'wacc', nameEn: 'WACC', nameAr: 'حاسبة المتوسط المرجح لتكلفة رأس المال' },
    ]
  },
  {
    id: 'sports',
    tools: [
      { id: 'xg', nameEn: 'Expected Goals (xG)', nameAr: 'حاسبة الأهداف المتوقعة' },
      { id: 'pace', nameEn: 'Running Pace', nameAr: 'حاسبة وتيرة الجري' },
      { id: 'marathon', nameEn: 'Marathon Predictor', nameAr: 'حاسبة التنبؤ بالماراثون' },
      { id: 'vo2max', nameEn: 'VO2 Max Estimate', nameAr: 'حاسبة الـ VO2 Max' },
    ]
  },
  {
    id: 'engineering',
    tools: [
      { id: 'ohm', nameEn: 'Ohm’s Law', nameAr: 'حاسبة قانون أوم' },
      { id: 'torque', nameEn: 'Torque Calculator', nameAr: 'حاسبة عزم الدوران' },
      { id: 'btu', nameEn: 'HVAC BTU Load', nameAr: 'حاسبة أحمال التكييف BTU' },
      { id: 'hydro', nameEn: 'Hydraulic Power', nameAr: 'حاسبة القدرة الهيدروليكية' },
    ]
  },
  {
    id: 'auto',
    tools: [
      { id: 'fuel-trip', nameEn: 'Trip Fuel Cost', nameAr: 'حاسبة وقود الرحلة' },
      { id: 'ev-charge', nameEn: 'EV Charge vs Gas', nameAr: 'مقارنة شحن الكهرباء بالبنزين' },
      { id: 'depreciation', nameEn: 'Vehicle Depreciation', nameAr: 'حاسبة إهلاك السيارة' },
      { id: 'solar-roi', nameEn: 'Solar ROI', nameAr: 'حاسبة عائد الطاقة الشمسية' },
    ]
  },
  {
    id: 'hr',
    tools: [
      { id: 'hire-cost', nameEn: 'Cost per Hire', nameAr: 'حاسبة تكلفة التوظيف' },
      { id: 'retention', nameEn: 'Retention Rate', nameAr: 'حاسبة معدل الاستبقاء' },
      { id: 'turnover', nameEn: 'Employee Turnover Cost', nameAr: 'حاسبة تكلفة دوران العمالة' },
    ]
  },
  {
    id: 'sustainability',
    tools: [
      { id: 'carbon', nameEn: 'Carbon Footprint', nameAr: 'حاسبة البصمة الكربونية' },
      { id: 'water-save', nameEn: 'Water Saving Impact', nameAr: 'حاسبة توفير المياه' },
      { id: 'recycle', nameEn: 'Recycling ROI', nameAr: 'حاسبة أثر إعادة التدوير' },
    ]
  },
  {
    id: 'culinary',
    tools: [
      { id: 'weight-conv', nameEn: 'Culinary Weight Converter', nameAr: 'حاسبة تحويل أوزان المطبخ' },
      { id: 'scale-recipe', nameEn: 'Recipe Scaler', nameAr: 'حاسبة مضاعفة المقادير' },
      { id: 'food-cost', nameEn: 'Plate Cost Percentage', nameAr: 'حاسبة تكلفة الطبق' },
    ]
  },
  {
    id: 'travel',
    tools: [
      { id: 'travel-budget', nameEn: 'Daily Travel Budget', nameAr: 'حاسبة ميزانية السفر' },
      { id: 'time-offset', nameEn: 'Time Zone Offset', nameAr: 'حاسبة فارقات التوقيت' },
      { id: 'miles-val', nameEn: 'Value of Miles', nameAr: 'حاسبة قيمة الأميال' },
    ]
  },
  {
    id: 'aviation',
    tools: [
      { id: 'mach', nameEn: 'Mach Number', nameAr: 'حاسبة رقم ماخ' },
      { id: 'eta-marine', nameEn: 'Marine ETA', nameAr: 'حاسبة زمن الوصول البحري' },
      { id: 'lift-force', nameEn: 'Aero Lift Force', nameAr: 'حاسبة قوة الرفع' },
    ]
  },
  {
    id: 'stats',
    tools: [
      { id: 'std-dev', nameEn: 'Standard Deviation', nameAr: 'حاسبة الانحراف المعياري' },
      { id: 'possion', nameEn: 'Poisson Distribution', nameAr: 'توزيع بواسون' },
      { id: 'sample-size', nameEn: 'Sample Size Calc', nameAr: 'حاسبة حجم العينة' },
    ]
  },
  {
    id: 'media',
    tools: [
      { id: 'bitrate', nameEn: 'Video Bitrate', nameAr: 'حاسبة معدل البت' },
      { id: 'dof', nameEn: 'Depth of Field', nameAr: 'حاسبة عمق المجال' },
      { id: 'storage-media', nameEn: 'Media Storage Needs', nameAr: 'حاسبة سعة التخزين' },
    ]
  },
  {
    id: 'gaming',
    tools: [
      { id: 'kd-ratio', nameEn: 'K/D Ratio', nameAr: 'حاسبة معدل القتل والموت' },
      { id: 'input-lag', nameEn: 'Input Lag Analysis', nameAr: 'حاسبة زمن الاستجابة' },
      { id: 'stream-profit', nameEn: 'Streaming Earnings', nameAr: 'حاسبة أرباح البث' },
    ]
  },
  {
    id: 'lifestyle',
    tools: [
      { id: 'pet-age', nameEn: 'Pet Human Age', nameAr: 'حاسبة عمر الحيوانات الأليفة' },
      { id: 'sub-audit', nameEn: 'Subscription Audit', nameAr: 'حاسبة تدقيق الاشتراكات' },
      { id: 'time-value', nameEn: 'Personal Time Value', nameAr: 'حاسبة قيمة الوقت الشخصي' },
    ]
  },
  {
    id: 'manufacturing',
    tools: [
      { id: 'filament', nameEn: '3D Filament Weight', nameAr: 'حاسبة وزن الفيلمنت' },
      { id: 'molding', nameEn: 'Molding Cycle Time', nameAr: 'حاسبة زمن التبريد' },
      { id: 'failure-cost', nameEn: 'Manufacturing Failure Cost', nameAr: 'حاسبة تكلفة الفشل' },
    ]
  },
  {
    id: 'cybersecurity',
    tools: [
      { id: 'brute-force', nameEn: 'Password Crack Time', nameAr: 'حاسبة وقت كسر الرقم السري' },
      { id: 'cvss', nameEn: 'CVSS Vulnerability Score', nameAr: 'حاسبة تقييم الثغرات' },
      { id: 'breach-impact', nameEn: 'Data Breach Impact', nameAr: 'حاسبة أثر الاختراق' },
    ]
  },
  {
    id: 'agentic',
    tools: [
      { id: 'agent-overhead', nameEn: 'Agent Coordination Cost', nameAr: 'حاسبة تكلفة تنسيق الوكلاء' },
      { id: 'autonomous-roi', nameEn: 'Autonomous AI ROI', nameAr: 'حاسبة عائد أتمتة الوكلاء' },
      { id: 'buffer-decay', nameEn: 'Context Buffer Decay', nameAr: 'تآكل سياق الذاكرة' },
    ]
  },
  {
    id: 'craft',
    tools: [
      { id: 'board-foot', nameEn: 'Board Foot Estimator', nameAr: 'حاسبة حجم الخشب' },
      { id: 'miter-angle', nameEn: 'Compound Miter Angle', nameAr: 'حاسبة زاوية القطع' },
      { id: 'wood-shrink', nameEn: 'Wood Shrinkage Rate', nameAr: 'حاسبة انكماش الخشب' },
    ]
  },
  {
    id: 'agri',
    tools: [
      { id: 'yield', nameEn: 'Crop Yield Estimation', nameAr: 'حاسبة تقدير غلة المحاصيل' },
      { id: 'npk', nameEn: 'Fertilizer (NPK) Ratio', nameAr: 'حاسبة نسب الأسمدة NPK' },
      { id: 'irrigation', nameEn: 'Irrigation Water Need', nameAr: 'حاسبة احتياجات مياه الري' },
      { id: 'livestock', nameEn: 'Livestock Feed Ratio', nameAr: 'حاسبة نسب وكفاءة العلف' },
    ]
  },
  {
    id: 'devops',
    tools: [
      { id: 'aws', nameEn: 'AWS / Cloud Cost Estimator', nameAr: 'حاسبة تكاليف الحوسبة السحابية AWS' },
      { id: 'uptime', nameEn: 'SLA Uptime Calculator', nameAr: 'حاسبة وقت التشغيل SLA' },
      { id: 'bandwidth', nameEn: 'Bandwidth Transfer Time', nameAr: 'حاسبة وقت نقل البيانات' },
      { id: 'load-balancer', nameEn: 'Load Balancer Distribution', nameAr: 'حاسبة توزيع الأحمال' },
    ]
  },
  {
    id: 'productivity',
    tools: [
      { id: 'hourly', nameEn: 'Hourly Rate to Annual Salary', nameAr: 'حاسبة الراتب السنوي بناءً على الساعة' },
      { id: 'meeting-cost', nameEn: 'Real-time Meeting Cost', nameAr: 'حاسبة تكلفة الاجتماع المباشر' },
      { id: 'focus-time', nameEn: 'Deep Work / Focus Timer', nameAr: 'مؤقت التركيز والعمل العميق' },
      { id: 'freelance-tax', nameEn: 'Freelance Net Income', nameAr: 'حاسبة صافي دخل العمل الحر' },
    ]
  },
  {
    id: 'marketing',
    tools: [
      { id: 'roas', nameEn: 'ROAS (Return on Ad Spend)', nameAr: 'حاسبة العائد على الإنفاق الإعلاني' },
      { id: 'cpc-cpm', nameEn: 'CPC vs CPM Comparison', nameAr: 'مقارنة تكلفة النقرة مقابل الظهور' },
      { id: 'ctr', nameEn: 'CTR (Click-Through Rate)', nameAr: 'حاسبة معدل النقر CTR' },
      { id: 'ltv-cac', nameEn: 'LTV to CAC Ratio', nameAr: 'حاسبة نسبة القيمة الدائمة إلى تكلفة الاستحواذ' },
    ]
  },
  {
    id: 'construction',
    tools: [
      { id: 'concrete', nameEn: 'Concrete Volume', nameAr: 'حاسبة حجم الخرسانة' },
      { id: 'brick', nameEn: 'Brick and Mortar Count', nameAr: 'حاسبة كمية الطوب والملاط' },
      { id: 'paint', nameEn: 'Paint Area and Gallons', nameAr: 'حاسبة مساحة وكمية الدهان' },
      { id: 'flooring', nameEn: 'Flooring / Tile Calculator', nameAr: 'حاسبة البلاط والأرضيات' },
    ]
  },
  {
    id: 'academic',
    tools: [
      { id: 'gpa', nameEn: 'GPA Calculator', nameAr: 'حاسبة المعدل التراكمي GPA' },
      { id: 'grade-curve', nameEn: 'Grading Curve', nameAr: 'حاسبة منحنى الدرجات' },
      { id: 'loan-repayment', nameEn: 'Student Loan Repayment', nameAr: 'حاسبة سداد القروض الطلابية' },
      { id: 'bibliography', nameEn: 'Citation Formatter', nameAr: 'منسق المراجع العلمية' },
    ]
  },
  {
    id: 'web3',
    tools: [
      { id: 'staking', nameEn: 'Staking Rewards (APR/APY)', nameAr: 'حاسبة عوائد التخزين APR/APY' },
      { id: 'impermanent', nameEn: 'Impermanent Loss', nameAr: 'حاسبة الخسارة غير الدائمة' },
      { id: 'gas-cost', nameEn: 'ETH Gas Estimator', nameAr: 'حاسبة تكلفة الغاز (ETH)' },
      { id: 'tokenomics', nameEn: 'Tokenomics Projection', nameAr: 'حاسبة اقتصاديات التوكنات' },
    ]
  },
  {
    id: 'banking',
    tools: [
      { id: 'emi-bank', nameEn: 'Equated Monthly Installment (EMI)', nameAr: 'حاسبة القسط الشهري المتساوي (EMI)' },
      { id: 'reducing-flat', nameEn: 'Reducing vs Flat Rate', nameAr: 'حاسبة الفائدة المتناقصة مقابل الفائدة الثابتة' },
      { id: 'amortization', nameEn: 'Amortization Schedule', nameAr: 'حاسبة جدول الاستهلاك' },
      { id: 'fd-bank', nameEn: 'Fixed Deposits (FD)', nameAr: 'حاسبة الودائع لأجل' },
      { id: 'cd-bank', nameEn: 'Certificates of Deposit (CDs)', nameAr: 'حاسبة شهادات الاستثمار' },
      { id: 'dti', nameEn: 'Debt-to-Income (DTI)', nameAr: 'حاسبة نسبة الدين إلى الدخل' },
      { id: 'lc-bank', nameEn: 'Letter of Credit (LC)', nameAr: 'حاسبة الاعتمادات المستندية' },
      { id: 'overdraft', nameEn: 'Overdraft Interest', nameAr: 'حاسبة الـ Overdraft' },
      { id: 'aggregator', nameEn: 'Loan Aggregator', nameAr: 'حاسبة القرض التجميعي' },
      { id: 'cashflow', nameEn: 'Cash Flow Coverage', nameAr: 'حاسبة الـ Cash Flow Coverage' },
      { id: 'credit-payoff', nameEn: 'Credit Card Payoff', nameAr: 'حاسبة سداد بطاقة الائتمان' },
      { id: 'prepay-penalty', nameEn: 'Prepayment Penalty', nameAr: 'حاسبة الـ Prepayment Penalty' },
      { id: 'sal-transfer', nameEn: 'Salary Transfer Benefit', nameAr: 'حاسبة تحويل الراتب' },
      { id: 'leasing', nameEn: 'Leasing Finance', nameAr: 'حاسبة التمويل التأجيري' },
      { id: 'balloon', nameEn: 'Balloon Payment', nameAr: 'حاسبة القرض البالون' },
    ]
  },
  {
    id: 'forex',
    tools: [
      { id: 'pip-value', nameEn: 'Pip Value', nameAr: 'حاسبة قيمة النقطة (Pip Value)' },
      { id: 'swap-rates', nameEn: 'Swap Rates', nameAr: 'حاسبة الـ Swap Rates' },
      { id: 'curr-conv', nameEn: 'Real-time Currency Converter', nameAr: 'حاسبة تحويل العملات اللحظي' },
      { id: 'spread-calc', nameEn: 'Spread Calculator', nameAr: 'حاسبة الـ Spread' },
      { id: 'correlation', nameEn: 'Currency Correlation', nameAr: 'حاسبة الارتباط بين العملات' },
      { id: 'carry-trade', nameEn: 'Carry Trade Yield', nameAr: 'حاسبة الـ Carry Trade' },
      { id: 'fibonacci', nameEn: 'Fibonacci Retracement', nameAr: 'حاسبة Fibonacci Retracement' },
    ]
  },
  {
    id: 'macro',
    tools: [
      { id: 'gdp-calc', nameEn: 'GDP Calculator', nameAr: 'حاسبة الناتج المحلي الإجمالي (GDP)' },
      { id: 'inflation-macro', nameEn: 'Inflation Rate Tracker', nameAr: 'حاسبة معدل التضخم' },
      { id: 'ppp-calc', nameEn: 'Purchasing Power Parity (PPP)', nameAr: 'حاسبة القوة الشرائية (PPP)' },
      { id: 'gdp-capita', nameEn: 'GDP Per Capita', nameAr: 'حاسبة نصيب الفرد من الناتج المحلي' },
      { id: 'unemployment', nameEn: 'Unemployment Rate', nameAr: 'حاسبة معدل البطالة' },
      { id: 'fiscal-deficit', nameEn: 'Fiscal Deficit', nameAr: 'حاسبة العجز المالي' },
      { id: 'debt-gdp', nameEn: 'Public Debt to GDP', nameAr: 'حاسبة الدين العام إلى الناتج المحلي' },
      { id: 'balance-payments', nameEn: 'Balance of Payments', nameAr: 'حاسبة ميزان المدفوعات' },
      { id: 'gini-coeff', nameEn: 'Gini Coefficient', nameAr: 'حاسبة معامل جيني' },
      { id: 'pop-growth', nameEn: 'Expected Pop. Growth', nameAr: 'حاسبة نمو السكان المتوقع' },
      { id: 'pop-density', nameEn: 'Population Density', nameAr: 'حاسبة الكثافة السكانية' },
      { id: 'intl-trade', nameEn: 'International Trade Balance', nameAr: 'حاسبة التجارة الخارجية' },
      { id: 'real-curr-val', nameEn: 'Real Currency Value', nameAr: 'حاسبة قيمة العملة الحقيقية' },
      { id: 'fx-reserves', nameEn: 'Foreign Exchange Reserves', nameAr: 'حاسبة الاحتياطي النقدي' },
      { id: 'cost-living', nameEn: 'Relative Cost of Living', nameAr: 'حاسبة تكلفة المعيشة النسبية' },
      { id: 'dependency-ratio', nameEn: 'Dependency Ratio', nameAr: 'حاسبة معدل الإعالة' },
      { id: 'labor-prod', nameEn: 'Labor Productivity', nameAr: 'حاسبة إنتاجية العمل' },
      { id: 'tax-fdi', nameEn: 'Tax Impact on FDI', nameAr: 'حاسبة أثر الضرائب على الاستثمار الأجنبي' },
      { id: 'hdi-calc', nameEn: 'Human Development Index (HDI)', nameAr: 'حاسبة مؤشر التنمية البشرية (HDI)' },
      { id: 'energy-cons', nameEn: 'National Energy Consumption', nameAr: 'حاسبة استهلاك الطاقة القومي' },
      { id: 'country-risk', nameEn: 'Country Risk Rating', nameAr: 'حاسبة مخاطر الدولة' },
      { id: 'sovereign-debt', nameEn: 'Sovereign Debt Cost', nameAr: 'حاسبة تكلفة الديون السيادية' },
      { id: 'tariffs', nameEn: 'Tariff Impact Analysis', nameAr: 'حاسبة أثر التعريفات الجمركية' },
      { id: 'gdp-usd', nameEn: 'GDP to USD Conversion', nameAr: 'حاسبة تحويل الناتج المحلي إلى الدولار' },
      { id: 'central-discount', nameEn: 'Central Discount Rate', nameAr: 'حاسبة معدل الخصم المركزي' },
      { id: 'output-gap', nameEn: 'Output Gap', nameAr: 'حاسبة فجوة الناتج' },
      { id: 'capital-outflow', nameEn: 'Capital Outflows', nameAr: 'حاسبة التدفقات النقدية الخارجة' },
      { id: 'subsidy', nameEn: 'Fuel & Goods Subsidy', nameAr: 'حاسبة دعم الوقود والسلع' },
      { id: 'real-min-wage', nameEn: 'Real Minimum Wage', nameAr: 'حاسبة الحد الأقصى للأجور الحقيقي' },
      { id: 'export-elasticity', nameEn: 'Export Demand Elasticity', nameAr: 'حاسبة مرونة الطلب على الصادرات' },
    ]
  },
  {
    id: 'strategy',
    tools: [
      { id: 'ansoff', nameEn: 'Ansoff Matrix', nameAr: 'حاسبة مصفوفة أنسوف' },
      { id: 'opp-cost', nameEn: 'Opportunity Cost of Time', nameAr: 'حاسبة قيمة وقت الموظف' },
      { id: 'viral-loop', nameEn: 'Viral Loop Efficiency', nameAr: 'حاسبة Viral Loop' },
      { id: 'health-score', nameEn: 'Customer Health Score', nameAr: 'حاسبة Customer Health Score' },
      { id: 'price-elasticity', nameEn: 'Pricing Elasticity', nameAr: 'حاسبة Pricing Elasticity' },
      { id: 'channel-eff', nameEn: 'Marketing Channel Efficiency', nameAr: 'حاسبة كفاءة القنوات التسويقية' },
      { id: 'bcg-matrix', nameEn: 'BCG Matrix Asset Alpha', nameAr: 'حاسبة مصفوفة BCG' },
      { id: 'tam-sam-som', nameEn: 'TAM / SAM / SOM', nameAr: 'حاسبة TAM / SAM / SOM' },
      { id: 'economies-scale', nameEn: 'Economies of Scale', nameAr: 'حاسبة Economies of Scale' },
      { id: 'tech-payback', nameEn: 'Tech Project Payback', nameAr: 'حاسبة Payback Period للمشاريع التقنية' },
    ]
  },
  {
    id: 'physics',
    tools: [
      { id: 'drake', nameEn: 'Drake Equation', nameAr: 'حاسبة معادلة دريك' },
      { id: 'time-dilation', nameEn: 'Time Dilation', nameAr: 'حاسبة تمدد الزمن' },
      { id: 'schwarzschild', nameEn: 'Schwarzschild Radius', nameAr: 'حاسبة نصف قطر شوارزشيلد' },
      { id: 'gravity', nameEn: 'Gravitational Force', nameAr: 'حاسبة قوة الجاذبية بين كوكبين' },
      { id: 'escape-vel', nameEn: 'Escape Velocity', nameAr: 'حاسبة سرعة الهروب' },
      { id: 'light-years', nameEn: 'Distance in Light Years', nameAr: 'حاسبة المسافة بالسنوات الضوئية' },
      { id: 'redshift', nameEn: 'Relativistic Redshift', nameAr: 'حاسبة الـ Redshift' },
      { id: 'emc2', nameEn: 'Einstein Energy (E=mc²)', nameAr: 'حاسبة طاقة أينشتاين (E = mc²)' },
    ]
  },
  {
    id: 'optimization',
    tools: [
      { id: 'pareto', nameEn: 'Pareto (80/20) Audit', nameAr: 'حاسبة الـ Pareto (80/20)' },
      { id: 'linear-prog', nameEn: 'Linear Programming', nameAr: 'حاسبة البرمجة الخطية' },
      { id: 'queuing', nameEn: 'Queuing Theory', nameAr: 'حاسبة الـ Queuing Theory' },
      { id: 'monte-carlo', nameEn: 'Monte Carlo Simulation', nameAr: 'حاسبة الـ Monte Carlo Simulation' },
      { id: 'auto-break', nameEn: 'Automation Breakeven', nameAr: 'حاسبة كفاءة الأتمتة' },
      { id: 'critical-path', nameEn: 'Critical Path Method (CPM)', nameAr: 'حاسبة مسار الكريتيكال' },
    ]
  },
  {
    id: 'costing',
    tools: [
      { id: 'burdened-cost', nameEn: 'Fully Burdened Unit Cost', nameAr: 'حاسبة تكلفة الوحدة الإجمالية' },
      { id: 'waste-cost', nameEn: 'Scrap & Waste Cost', nameAr: 'حاسبة تكلفة المواد الهالكة' },
      { id: 'oee-calc', nameEn: 'Overall Equipment Effectiveness', nameAr: 'حاسبة كفاءة المعدات الشاملة (OEE)' },
      { id: 'changeover', nameEn: 'Changeover Cost', nameAr: 'حاسبة تكلفة تغيير المنتج' },
      { id: 'maint-cost', nameEn: 'Preventive vs Reactive Maint.', nameAr: 'حاسبة تكلفة الصيانة الوقائية مقابل الإصلاحية' },
      { id: 'machine-energy', nameEn: 'Machine Energy Cons.', nameAr: 'حاسبة استهلاك الطاقة للماكينات' },
      { id: 'storage-cost', nameEn: 'Storage Cost per sqm', nameAr: 'حاسبة تكلفة التخزين لكل متر مربع' },
      { id: 'packaging', nameEn: 'Packaging & Bundle Cost', nameAr: 'حاسبة تكلفة التعبئة والتغليف' },
      { id: 'benefit-cost', nameEn: 'Benefit-Cost Ratio', nameAr: 'حاسبة نسبة التكلفة إلى الفائدة' },
      { id: 'labor-cost', nameEn: 'Direct vs Indirect Labor', nameAr: 'حاسبة تكلفة القوى العاملة' },
    ]
  },
  {
    id: 'supply-chain',
    tools: [
      { id: 'eoq', nameEn: 'Economic Order Quantity (EOQ)', nameAr: 'حاسبة كمية الطلب الاقتصادية (EOQ)' },
      { id: 'reorder-point', nameEn: 'Reorder Point (ROP)', nameAr: 'حاسبة نقطة إعادة الطلب' },
      { id: 'safety-stock', nameEn: 'Safety Stock Level', nameAr: 'حاسبة مخزون الأمان (Safety Stock)' },
      { id: 'shipping-kg', nameEn: 'Shipping Cost per KG', nameAr: 'حاسبة تكلفة الشحن لكل كيلوغرام' },
      { id: 'cross-dock', nameEn: 'Cross-Docking Efficiency', nameAr: 'حاسبة الـ Cross-Docking' },
      { id: 'order-cycle', nameEn: 'Order Cycle Time', nameAr: 'حاسبة زمن دورة الطلب' },
      { id: 'forecast-acc', nameEn: 'Forecast Accuracy', nameAr: 'حاسبة دقة التنبؤ بالطلب' },
      { id: 'reverse-log', nameEn: 'Reverse Logistics Cost', nameAr: 'حاسبة تكلفة المرتجعات' },
      { id: 'container-util', nameEn: 'Container Load Efficiency', nameAr: 'حاسبة كفاءة تحميل الحاويات' },
      { id: 'supplier-score', nameEn: 'Supplier Scorecard', nameAr: 'حاسبة مؤشر أداء الموردين' },
    ]
  }
];
