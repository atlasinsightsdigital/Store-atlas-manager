'use client';

import { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getFinancialSummaryAction } from '@/app/actions';
import type { GenerateFinancialSummaryInput } from '@/ai/flows/generate-financial-summary';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

type SummaryCardProps = {
  financialData: GenerateFinancialSummaryInput;
};

export function SummaryCard({ financialData }: SummaryCardProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary(null);

    const result = await getFinancialSummaryAction(financialData);

    if (result.success) {
      setSummary(result.summary);
    } else {
      toast({
        variant: "destructive",
        title: "Error Generating Summary",
        description: result.error,
      });
    }
    setIsLoading(false);
  };

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="text-primary" />
          <span className="font-headline">AI-Powered Summary</span>
        </CardTitle>
        <CardDescription>
          Get an instant analysis of your financial performance.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center">
            <Button onClick={handleGenerateSummary} disabled={isLoading}>
                {isLoading ? 'Generating...' : 'Generate Summary'}
            </Button>
        </div>
        {isLoading && (
          <div className="space-y-2 pt-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        )}
        {summary && (
          <div className="p-4 bg-accent/50 rounded-lg border">
            <p className="text-sm text-foreground whitespace-pre-wrap font-body">
              {summary}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
