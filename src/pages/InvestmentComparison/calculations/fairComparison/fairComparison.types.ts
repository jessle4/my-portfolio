import type { CombinedPropertyInput } from "../combined/combined.types";

export type FairPropertyInput = Omit<
  CombinedPropertyInput,
  "projectionYears"
>;
export type MonthlyAllocation = "offset" | "stocks";

export interface FairStockStrategyInput {
  initialInvestment: number;
  monthlyContribution: number;
  annualReturnRate: number;
  annualFeeRate: number;
}

export interface FairComparisonInput {
  startingCapital: number;
  monthlyExternalCashBudget: number;
  projectionYears: number;
  inflationRate: number;
  stocks: FairStockStrategyInput;
  property: FairPropertyInput;
  monthlyAllocationPriority?: MonthlyAllocation[];
}

export interface FairStocksMonth {
  month: number;
  year: number;
  stockBalance: number;
  cashBalance: number;
  stockContribution: number;
  cumulativeContributions: number;
  cumulativeFees: number;
  cumulativeExternalCash: number;
  netWorth: number;
  inflationAdjustedNetWorth: number;
}

export interface FairStocksYear
  extends Omit<FairStocksMonth, "month" | "stockContribution"> {}

export interface FairPropertyMonth {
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
  mortgageExtraPayment: number;
  mortgageInterest: number;
  interestSaved: number;
  openingOffsetBalance: number;
  offsetBalanceForInterest: number;
  offsetWithdrawal: number;
  offsetDeposit: number;
  rentalSurplusToOffset: number;
  offsetBalance: number;
  monthlyExternalCashBudget: number;
  openingRetainedCashBalance: number;
  cashAvailableBeforeAllocations: number;
  propertySideStockContribution: number;
  rentalSurplusInvestedInStocks: number;
  propertySideStockBalance: number;
  retainedCashBalance: number;
  cashFlow: number;
  cumulativeCashFlow: number;
  cumulativeInterestSaved: number;
  cumulativeStockContributions: number;
  cumulativeStockFees: number;
  cumulativeExternalCash: number;
  netWorth: number;
  inflationAdjustedNetWorth: number;
}

export interface FairPropertyYear
  extends Omit<
    FairPropertyMonth,
    "month" | "mortgagePayment" | "cashAvailableBeforeAllocations"
  > {
  mortgagePayments: number;
}

export interface FairFundingShortfall {
  month: number;
  availableCash: number;
  requiredCash: number;
  amount: number;
}

export interface FairPropertyProjection {
  feasible: boolean;
  fundingShortfall: FairFundingShortfall | null;
  loanPrincipal: number;
  initialCashRequired: number;
  unallocatedStartingCash: number;
  scheduledMonthlyMortgagePayment: number;
  baselineMortgagePayoffMonth: number | null;
  mortgagePayoffMonth: number | null;
  totalInterestSaved: number;
  monthly: FairPropertyMonth[];
  annual: FairPropertyYear[];
}

export interface FairComparisonResult {
  startingCapital: number;
  monthlyExternalCashBudget: number;
  projectionYears: number;
  stocksOnly: {
    initialCashBalance: number;
    monthly: FairStocksMonth[];
    annual: FairStocksYear[];
  };
  propertyAndStocks: FairPropertyProjection;
}
