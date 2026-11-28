import { type PropertyInput } from "../property/property.types.ts";

export type SurplusAllocation = "offset" | "stocks" | "cash";

export interface OffsetAccountInput {
  initialBalance: number;
  monthlyDeposit: number;
  monthlyWithdrawal: number;
}

export interface PropertyShareInput {
  initialInvestment: number;
  monthlyContribution: number;
  annualReturnRate: number;
  annualFeeRate: number;
  inflationRate: number;
}

export interface CombinedPropertyInput extends PropertyInput {
  offset: OffsetAccountInput;
  propertyShares: PropertyShareInput;
  rentalSurplusAllocation: SurplusAllocation;
  postPayoffAllocation: SurplusAllocation;
}

export interface CombinedPropertyMonth {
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
  interestBearingMortgageBalance: number;
  principalRepaid: number;
  openingOffsetBalance: number;
  offsetBalanceForInterest: number;
  offsetDeposit: number;
  offsetWithdrawal: number;
  rentalSurplusToOffset: number;
  offsetBalance: number;
  interestSaved: number;
  cumulativeInterestSaved: number;
  cashFlow: number;
  retainedCashBalance: number;
  outOfPocket: number;
  cumulativeCashFlow: number;
  cumulativeOutOfPocket: number;
  propertySideStockContribution: number;
  rentalSurplusInvestedInStocks: number;
  propertySideStockBalance: number;
  cumulativeStockContributions: number;
  cumulativeExternalStockContributions: number;
  cumulativeStockFees: number;
  cumulativeRentalSurplusInvestedInStocks: number;
  stockNetGrowth: number;
  inflationAdjustedStockBalance: number;
  cumulativeExternalCash: number;
  netWorth: number;
  inflationAdjustedNetWorth: number;
}

export interface CombinedPropertyYear
  extends Omit<CombinedPropertyMonth, "month" | "mortgagePayment"> {
  mortgagePayments: number;
}

export interface CombinedPropertyProjection {
  loanPrincipal: number;
  initialCashRequired: number;
  initialOffsetBalance: number;
  initialPropertySideStockInvestment: number;
  scheduledMonthlyMortgagePayment: number;
  baselineMortgagePayoffMonth: number | null;
  mortgagePayoffMonth: number | null;
  totalInterestSavedOverLoan: number;
  monthly: CombinedPropertyMonth[];
  annual: CombinedPropertyYear[];
}
