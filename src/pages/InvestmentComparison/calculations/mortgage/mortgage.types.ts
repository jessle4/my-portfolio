export interface MortgageInput {
  principal: number;
  annualInterestRate: number;
  termYears: number;
  extraMonthlyRepayment: number;
}

export interface MortgageMonth {
  month: number;
  openingBalance: number;
  interestBearingBalance: number;
  scheduledPayment: number;
  payment: number;
  interest: number;
  principalPaid: number;
  closingBalance: number;
}

export interface MortgageProjection {
  scheduledMonthlyPayment: number;
  payoffMonth: number | null;
  months: MortgageMonth[];
}

export interface MortgageInstallmentInput {
  openingBalance: number;
  annualInterestRate: number;
  scheduledPayment: number;
  extraMonthlyRepayment: number;
  offsetBalance: number;
  isFinalPayment: boolean;
}

export interface MortgageInstallment {
  interestBearingBalance: number;
  payment: number;
  interest: number;
  principalPaid: number;
  closingBalance: number;
}
