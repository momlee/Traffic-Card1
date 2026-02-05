
export enum CardType {
  KPASS = 'KPASS',
  CLIMATE = 'CLIMATE',
  MODU = 'MODU'
}

export enum UserRegion {
  SEOUL = 'seoul',
  GYEONGGI = 'gyeonggi',
  NATIONWIDE = 'nationwide'
}

export enum UserCategory {
  GENERAL = 'general',
  YOUTH = 'youth',
  LOW_INCOME = 'low_income'
}

export interface CalculationResult {
  recommendedCard: string;
  savings: number;
  description: string;
  details: string[];
}
