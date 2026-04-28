/**
 * EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
 */
export function calculateEMI(P: number, annualRate: number, tenureYears: number): number {
  const r = annualRate / 100 / 12;
  const n = tenureYears * 12;
  if (r === 0) return P / n;
  return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

/**
 * SIP Future Value: monthly * ((1 + r)^n - 1) / r * (1 + r)
 */
export function calculateSIP(monthly: number, annualRate: number, years: number, stepUpPercent: number = 0): number {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  
  if (stepUpPercent === 0) {
    if (r === 0) return monthly * n;
    return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  }

  // With Step-Up: Need to calculate year by year or month by month
  let totalValue = 0;
  let currentMonthly = monthly;
  
  for (let year = 1; year <= years; year++) {
    for (let month = 1; month <= 12; month++) {
      totalValue = (totalValue + currentMonthly) * (1 + r);
    }
    currentMonthly *= (1 + stepUpPercent / 100);
  }
  
  return totalValue;
}

/**
 * Compound Interest: P * (1 + r/n)^(n*t)
 */
export function calculateCompound(P: number, rate: number, frequency: number, years: number, monthlyContribution: number = 0): number {
  const r = rate / 100;
  const n = frequency;
  const t = years;
  
  if (monthlyContribution === 0) {
    return P * Math.pow(1 + r / n, n * t);
  }

  // If there's an additional monthly contribution, it's more complex
  let total = P;
  const monthlyRate = r / 12;
  const totalMonths = t * 12;

  for (let i = 0; i < totalMonths; i++) {
    total = (total + monthlyContribution) * (1 + monthlyRate);
  }
  
  return total;
}

/**
 * Inflation Future Value
 */
export function calculateInflation(amount: number, inflationRate: number, years: number): number {
  return amount * Math.pow(1 + inflationRate / 100, years);
}

/**
 * Retirement Corpus: monthlyExpense * 12 * factor
 * factor is based on safe withdrawal rate (e.g. 4%)
 */
export function calculateRetirement(
  currentAge: number,
  retirementAge: number,
  monthlyExpenses: number,
  inflationPercent: number,
  returnOnInvestmentPercent: number,
  postRetirementReturnPercent: number
): { corpusNeeded: number; monthlySavingsNeeded: number } {
  const yearsToRetire = Math.max(1, retirementAge - currentAge);
  const futureMonthlyExpenses = calculateInflation(monthlyExpenses, inflationPercent, yearsToRetire);
  
  // Post-retirement corpus based on withdrawal rate
  // Real return = (1+r)/(1+i) - 1
  const realReturn = ((1 + postRetirementReturnPercent / 100) / (1 + inflationPercent / 100)) - 1;
  
  // Annuity formula for retirement corpus (assuming 30 years of retirement)
  const yearsOfRetirement = 30;
  const n = yearsOfRetirement;
  const corpusNeeded = futureMonthlyExpenses * 12 * ((1 - Math.pow(1 + realReturn, -n)) / realReturn);

  // Monthly savings needed to reach corpus
  const r = returnOnInvestmentPercent / 100 / 12;
  const months = yearsToRetire * 12;
  const monthlySavingsNeeded = corpusNeeded / (((Math.pow(1 + r, months) - 1) / r) * (1 + r));

  return { corpusNeeded, monthlySavingsNeeded };
}

/**
 * FD Calculator: P * (1 + r/n)^(n*t)
 */
export function calculateFD(P: number, rate: number, years: number): { maturityAmount: number; interestGained: number } {
  const r = rate / 100;
  // FD usually compounded quarterly
  const n = 4;
  const maturityAmount = P * Math.pow(1 + r / n, n * years);
  const interestGained = maturityAmount - P;
  return { maturityAmount, interestGained };
}

/**
 * Amortization Schedule
 */
export interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  balance: number;
}

export function buildAmortization(P: number, annualRate: number, tenureYears: number): AmortizationRow[] {
  const r = annualRate / 100 / 12;
  const n = tenureYears * 12;
  const emi = calculateEMI(P, annualRate, tenureYears);
  let balance = P;
  
  return Array.from({ length: n }, (_, i) => {
    const interest = balance * r;
    const principal = emi - interest;
    balance = Math.max(0, balance - principal);
    return {
      month: i + 1,
      emi,
      principal,
      interest,
      balance,
    };
  });
}
