import type { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type FinancialCardProps = {
  title: string;
  value: number;
  icon: ReactNode;
  description: string;
  formatAsCurrency?: boolean;
  isPercentage?: boolean;
};

export function FinancialCard({
  title,
  value,
  icon,
  description,
  formatAsCurrency = false,
  isPercentage = false,
}: FinancialCardProps) {
  const displayValue = isPercentage
    ? `${value.toFixed(2)}%`
    : new Intl.NumberFormat('en-US', {
        style: formatAsCurrency ? 'currency' : 'decimal',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">
          {displayValue}
        </div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
