export interface PropertyExpenses {
  strata: number;
  councilRates: number;
  waterRates: number;
  insurance: number;
  maintenance: number;
  other: number;
}

export interface PropertyInput {
  purchasePrice: number;
  deposit: number;
  upfrontPurchaseCosts: number;
  financedPurchaseCosts: number;
  annualMortgageRate: number;
  mortgageTermYears: number;
  extraMonthlyRepayment: number;
  annualPropertyGrowthRate: number;
  monthlyGrossRent: number;
  annualRentalGrowthRate: number;
  vacancyWeeksPerYear: number;
  propertyManagementRate: number;
  annualExpenses: PropertyExpenses;
  projectionYears: number;
}

export interface PropertyMonth {
  month: number;
  year: number;
  propertyValue: number;
  loanBalance: number;
  propertyEquity: number;
  grossRent: number;
  vacancyAllowance: number;
  rentReceived: number;
  operatingExpenses: number;
  propertyManagementFee: number;
  mortgagePayment: number;
  mortgageInterest: number;
  principalRepaid: number;
  cashFlow: number;
  retainedCashBalance: number;
  outOfPocket: number;
  cumulativeCashFlow: number;
  cumulativeOutOfPocket: number;
}

export interface PropertyYear {
  year: number;
  propertyValue: number;
  loanBalance: number;
  propertyEquity: number;
  grossRent: number;
  vacancyAllowance: number;
  rentReceived: number;
  operatingExpenses: number;
  propertyManagementFee: number;
  mortgagePayments: number;
  mortgageInterest: number;
  principalRepaid: number;
  cashFlow: number;
  retainedCashBalance: number;
  cumulativeCashFlow: number;
  cumulativeOutOfPocket: number;
}

export interface PropertyProjection {
  loanPrincipal: number;
  initialCashRequired: number;
  scheduledMonthlyMortgagePayment: number;
  mortgagePayoffMonth: number | null;
  monthly: PropertyMonth[];
  annual: PropertyYear[];
}
