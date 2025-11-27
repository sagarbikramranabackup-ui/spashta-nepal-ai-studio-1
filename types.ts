export enum CauseCategory {
  Health = 'Health',
  Education = 'Education',
  Infrastructure = 'Infrastructure',
  Religious = 'Religious', // Punya Kosh
  Emergency = 'Emergency'
}

export interface Cause {
  id: string;
  title: string;
  nepaliTitle: string;
  description: string;
  location: string;
  targetAmount: number;
  raisedAmount: number;
  image: string;
  category: CauseCategory;
  isPunyaKosh: boolean;
  donorsCount: number;
  punyaMultiplier?: number; // 1.5x punya for special days
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  salary: number; // Monthly
  image: string;
}

export interface DonationPreset {
  amount: number;
  label: string;
  significance: string;
}
