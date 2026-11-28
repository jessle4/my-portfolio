export interface StockInvestmentInput {
  initialInvestment: number;
  monthlyContribution: number;
  annualReturnRate: number;
  annualFeeRate: number;
  inflationRate: number;
  years: number;
}

export interface StockInvestmentYear {
  year: number;
  nominalBalance: number;
  inflationAdjustedBalance: number;
  cumulativeContributions: number;
  cumulativeFees: number;
  netGrowth: number;
}

export interface StockInvestmentMonthInput {
  startingBalance: number;
  monthlyContribution: number;
  annualReturnRate: number;
  annualFeeRate: number;
}

export interface StockInvestmentMonth {
  endingBalance: number;
  fee: number;
}
