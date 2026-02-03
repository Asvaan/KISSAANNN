
export interface YieldRecord {
  year: number;
  season: 'Kharif' | 'Rabi' | 'Zaid'; // Indian crop seasons
  cropType: string;
  yieldPerHectare: number; // in quintals
  totalYield: number; // in quintals
  quality: 'Excellent' | 'Good' | 'Average' | 'Poor';
  rainfall: number; // mm
  irrigationUsed: boolean;
}

export interface LoanApplication {
  appliedDate: string;
  requestedAmount: number; // in lakhs
  purpose: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface RiskVector {
  id: string;
  name: string;
  status: 'CLEAR' | 'WARNING' | 'VIOLATION';
  confidence: number;
  description: string;
}

export interface FarmerData {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
  landParcel?: [number, number][]; // Array of [lng, lat] coordinates forming polygon
  landArea?: number; // Area in hectares
  score: number;
  vhiData: { month: string; value: number }[];
  soilMoisture: number;
  harvestConsistency: number;
  neighborhoodBenchmark: number;
  gli: number;
  narrative: string;
  recommendation: 'APPROVED' | 'REVIEW' | 'REJECTED';
  riskVectors: RiskVector[];
  yieldHistory: YieldRecord[]; // 2-3 years of yield data
  loanApplication: LoanApplication;
  averageYield: number; // calculated average yield per hectare
  yieldConsistency: number; // 0-100 score
  yieldTrend: 'INCREASING' | 'STABLE' | 'DECREASING';
}

export interface AnalysisResult {
  land_type: string;
  confidence: number;
  analysis: string;
  violations_found: string[];
  fraud_score: number;
}
