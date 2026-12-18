
export type SmsRiskLevel = 'Low' | 'Medium' | 'High';

export type SmsFinding = {
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'danger';
};

export type SmsScanResult = {
  message: string;
  riskScore: number;
  riskLevel: SmsRiskLevel;
  findings: SmsFinding[];
  recommendation: string;
};
