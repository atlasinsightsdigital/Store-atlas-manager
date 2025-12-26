import type { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

type ActionCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
};

export function ActionCard({ icon, title, description, children }: ActionCardProps) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-2xl w-full">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
        <div className="p-3 bg-primary/10 rounded-full">
            {icon}
        </div>
        <div className="flex-1">
            <CardTitle className="text-xl font-bold">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}
