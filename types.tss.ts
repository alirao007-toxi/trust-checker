
export type PasswordStrength = 'Weak' | 'Medium' | 'Strong';

export type PasswordFinding = {
  title: string;
  description: string;
  passed: boolean;
};

export type PasswordScanResult = {
  score: number;
  strength: PasswordStrength;
  findings: PasswordFinding[];
  recommendation: string;
};
