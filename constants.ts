import { FarmerData, YieldRecord, LoanApplication } from './types';
import {
  generateYieldHistory,
  calculateAverageYield,
  calculateYieldConsistency,
  determineYieldTrend,
  generateLoanApplication
} from './utils/yieldHelpers';

export const generateVhiData = (baseline: number) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map(month => ({
    month,
    value: parseFloat((baseline + (Math.random() - 0.5) * 0.3).toFixed(2))
  }));
};

// Helper function to create a farmer with calculated yield metrics
const createFarmer = (
  id: string,
  name: string,
  location: { lat: number; lng: number },
  landParcel: [number, number][],
  landArea: number,
  score: number,
  soilMoisture: number,
  harvestConsistency: number,
  neighborhoodBenchmark: number,
  gli: number,
  recommendation: 'APPROVED' | 'REVIEW' | 'REJECTED',
  riskVectors: any[],
  baseYield: number,
  consistency: 'high' | 'medium' | 'low',
  vhiBaseline: number
): FarmerData => {
  const yieldHistory = generateYieldHistory(landArea, baseYield, consistency);
  const loanApplication = generateLoanApplication(recommendation, landArea);
  const averageYield = calculateAverageYield(yieldHistory);
  const yieldConsistency = calculateYieldConsistency(yieldHistory);
  const yieldTrend = determineYieldTrend(yieldHistory);

  return {
    id,
    name,
    location,
    landParcel,
    landArea,
    score,
    soilMoisture,
    harvestConsistency,
    neighborhoodBenchmark,
    gli,
    recommendation,
    narrative: "",
    vhiData: generateVhiData(vhiBaseline),
    riskVectors,
    yieldHistory,
    loanApplication,
    averageYield,
    yieldConsistency,
    yieldTrend
  };
};

export const MOCK_FARMERS: FarmerData[] = [
  createFarmer(
    "KC-F8291",
    "Rajesh Kumar",
    { lat: 28.6139, lng: 77.2090 },
    [
      [77.2075, 28.6125],
      [77.2105, 28.6125],
      [77.2105, 28.6153],
      [77.2075, 28.6153],
    ],
    3.8,
    785,
    42.8,
    92,
    18.4,
    0.72,
    'APPROVED',
    [
      { id: 'sb', name: 'Stubble Burning', status: 'CLEAR', confidence: 0.99, description: 'No thermal anomalies detected.' },
      { id: 'gc', name: 'Ghost Crop Audit', status: 'CLEAR', confidence: 0.94, description: 'Spectral signature matches Wheat.' },
      { id: 'lu', name: 'Land-Use Compliance', status: 'WARNING', confidence: 0.85, description: 'Pump house structure detected.' }
    ],
    42,
    'high',
    0.5
  ),
  createFarmer(
    "KC-F9102",
    "Meena Devi",
    { lat: 28.6210, lng: 77.2150 },
    [
      [77.2135, 28.6195],
      [77.2165, 28.6197],
      [77.2163, 28.6223],
      [77.2137, 28.6221],
    ],
    2.5,
    620,
    38.2,
    78,
    -4.2,
    0.58,
    'REVIEW',
    [
      { id: 'gc', name: 'Ghost Crop Audit', status: 'WARNING', confidence: 0.72, description: 'Spectral mismatch detected for declared crop.' },
      { id: 'sb', name: 'Stubble Burning', status: 'VIOLATION', confidence: 0.91, description: 'Thermal signature detected 3 times in last season.' }
    ],
    35,
    'medium',
    0.4
  ),
  createFarmer(
    "KC-F3456",
    "Suresh Raina",
    { lat: 28.5950, lng: 77.1980 },
    [
      [77.1965, 28.5935],
      [77.1995, 28.5937],
      [77.1993, 28.5965],
      [77.1967, 28.5963],
    ],
    4.2,
    812,
    45.6,
    95,
    22.1,
    0.79,
    'APPROVED',
    [
      { id: 'sb', name: 'Stubble Burning', status: 'CLEAR', confidence: 0.98, description: 'No violations detected.' },
      { id: 'gc', name: 'Ghost Crop Audit', status: 'CLEAR', confidence: 0.96, description: 'Verified Rice signature.' }
    ],
    44,
    'high',
    0.6
  ),
  createFarmer(
    "KC-F7788",
    "Amitabh Patel",
    { lat: 28.6050, lng: 77.2250 },
    [
      [77.2235, 28.6035],
      [77.2265, 28.6037],
      [77.2263, 28.6065],
      [77.2237, 28.6063],
    ],
    3.5,
    485,
    32.1,
    65,
    -12.8,
    0.42,
    'REJECTED',
    [
      { id: 'lu', name: 'Land-Use Violation', status: 'VIOLATION', confidence: 0.98, description: 'Illegal warehouse construction found on plot.' },
      { id: 'im', name: 'Illegal Mining', status: 'WARNING', confidence: 0.82, description: 'Unusual soil displacement patterns.' }
    ],
    22,
    'low',
    0.3
  ),
  createFarmer(
    "KC-F5590",
    "Priyanka Singh",
    { lat: 28.6300, lng: 77.2050 },
    [
      [77.2025, 28.6278],
      [77.2075, 28.6280],
      [77.2073, 28.6322],
      [77.2027, 28.6320],
    ],
    6.2,
    845,
    48.9,
    97,
    31.2,
    0.88,
    'APPROVED',
    [
      { id: 'sb', name: 'Stubble Burning', status: 'CLEAR', confidence: 1.0, description: 'Pristine thermal environment.' }
    ],
    46,
    'high',
    0.65
  ),
  createFarmer(
    "KC-F1122",
    "Vikram Rathore",
    { lat: 28.5800, lng: 77.1600 },
    [
      [77.1575, 28.5778],
      [77.1625, 28.5780],
      [77.1623, 28.5822],
      [77.1577, 28.5820],
    ],
    4.8,
    798,
    44.3,
    93,
    25.7,
    0.76,
    'APPROVED',
    [
      { id: 'gc', name: 'Ghost Crop Audit', status: 'CLEAR', confidence: 0.96, description: 'Verified Sugarcane signature.' }
    ],
    40,
    'high',
    0.48
  )
];
