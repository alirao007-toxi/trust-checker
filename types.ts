
export type EmailRiskLevel = 'Low' | 'Medium' | 'High';

export type EmailFinding = {
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'danger';
};

export type EmailScanResult = {
  riskScore: number;
  riskLevel: EmailRiskLevel;
  findings: EmailFinding[];
  recommendation: string;
};
