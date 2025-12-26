import { Header } from '@/components/layout/header';
import { FinancialCard } from '@/components/dashboard/financial-card';
import { SummaryCard } from '@/components/dashboard/summary-card';
import { DollarSign, TrendingUp, Percent } from 'lucide-react';

const MOCK_DATA = {
  revenue: 120550.75,
  expenses: 75344.25,
  transactions: [
    { id: 'txn_1', date: '2024-07-15', amount: 5000, type: 'income', description: 'Client A Payment' },
    { id: 'txn_2', date: '2024-07-14', amount: -1200, type: 'expense', description: 'Software Subscription' },
    { id: 'txn_3', date: '2024-07-14', amount: -450, type: 'expense', description: 'Office Supplies' },
    { id: 'txn_4', date: '2024-07-13', amount: 12000, type: 'income', description: 'Project B Milestone' },
    { id: 'txn_5', date: '2024-07-12', amount: -2500, type: 'expense', description: 'Freelancer Payout' },
  ],
};

export default function Home() {
  const profit = MOCK_DATA.revenue - MOCK_DATA.expenses;
  const margin = MOCK_DATA.revenue > 0 ? (profit / MOCK_DATA.revenue) * 100 : 0;

  const financialData = {
    revenue: MOCK_DATA.revenue,
    profit: profit,
    margin: margin,
    transactionData: JSON.stringify(MOCK_DATA.transactions, null, 2),
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold font-headline text-foreground">Your Financial Overview</h2>
            <p className="text-muted-foreground">Here's a snapshot of your capital performance.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <FinancialCard
              title="Total Revenue"
              value={financialData.revenue}
              icon={<DollarSign />}
              description="From all income sources"
              formatAsCurrency
            />
            <FinancialCard
              title="Net Profit"
              value={financialData.profit}
              icon={<TrendingUp />}
              description="After all expenses"
              formatAsCurrency
            />
            <FinancialCard
              title="Profit Margin"
              value={financialData.margin}
              icon={<Percent />}
              description="Profit as % of revenue"
              isPercentage
            />
          </div>
          <SummaryCard financialData={financialData} />
        </div>
      </main>
    </div>
  );
}
