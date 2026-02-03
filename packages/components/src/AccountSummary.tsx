import { Card } from '@repo/ui';

export interface AccountSummaryProps {
  accountId: string;
  balance?: string;
  children?: React.ReactNode;
}

export function AccountSummary({ accountId, balance, children }: AccountSummaryProps) {
  return (
    <Card>
      <h3>Account {accountId}</h3>
      {balance != null && <p>Balance: {balance}</p>}
      {children}
    </Card>
  );
}
