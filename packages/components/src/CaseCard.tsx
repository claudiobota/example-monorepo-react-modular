import { Card } from '@repo/ui';

export interface CaseCardProps {
  title: string;
  id: string;
  children?: React.ReactNode;
}

export function CaseCard({ title, id, children }: CaseCardProps) {
  return (
    <Card>
      <h3>{title}</h3>
      <p>Case ID: {id}</p>
      {children}
    </Card>
  );
}
