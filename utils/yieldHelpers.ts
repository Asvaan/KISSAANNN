import { YieldRecord, LoanApplication } from '../types';

/**
 * Generate realistic 2-3 years of yield history for a farmer
 */
export const generateYieldHistory = (
    landArea: number,
    baseYield: number,
    consistency: 'high' | 'medium' | 'low'
): YieldRecord[] => {
    const history: YieldRecord[] = [];
    const currentYear = 2025;
    const years = [2023, 2024, 2025];

    // Variation based on consistency
    const variationMap = {
        high: 0.08,    // ±8% variation
        medium: 0.20,  // ±20% variation
        low: 0.35      // ±35% variation
    };

    const variation = variationMap[consistency];

    years.forEach((year, yearIndex) => {
        // Kharif season (June-October) - Rice, Cotton, Maize
        const kharifCrops = ['Rice', 'Cotton', 'Maize'];
        const kharifCrop = kharifCrops[Math.floor(Math.random() * kharifCrops.length)];
        const kharifYield = baseYield * (0.85 + Math.random() * 0.3) * (1 + (Math.random() - 0.5) * variation);

        history.push({
            year,
            season: 'Kharif',
            cropType: kharifCrop,
            yieldPerHectare: parseFloat(kharifYield.toFixed(1)),
            totalYield: parseFloat((kharifYield * landArea).toFixed(1)),
            quality: kharifYield > baseYield * 1.1 ? 'Excellent' : kharifYield > baseYield * 0.95 ? 'Good' : kharifYield > baseYield * 0.8 ? 'Average' : 'Poor',
            rainfall: Math.floor(700 + Math.random() * 400), // 700-1100mm
            irrigationUsed: Math.random() > 0.3
        });

        // Rabi season (November-March) - Wheat, Mustard, Barley
        const rabiCrops = ['Wheat', 'Mustard', 'Barley'];
        const rabiCrop = rabiCrops[Math.floor(Math.random() * rabiCrops.length)];
        const rabiYield = baseYield * (0.9 + Math.random() * 0.25) * (1 + (Math.random() - 0.5) * variation);

        history.push({
            year,
            season: 'Rabi',
            cropType: rabiCrop,
            yieldPerHectare: parseFloat(rabiYield.toFixed(1)),
            totalYield: parseFloat((rabiYield * landArea).toFixed(1)),
            quality: rabiYield > baseYield * 1.1 ? 'Excellent' : rabiYield > baseYield * 0.95 ? 'Good' : rabiYield > baseYield * 0.8 ? 'Average' : 'Poor',
            rainfall: Math.floor(80 + Math.random() * 120), // 80-200mm
            irrigationUsed: true // Rabi usually needs irrigation
        });

        // Zaid season (March-June) - Only for some years
        if (Math.random() > 0.4 && yearIndex < 2) { // Not all farmers do Zaid
            const zaidCrops = ['Vegetables', 'Watermelon', 'Cucumber'];
            const zaidCrop = zaidCrops[Math.floor(Math.random() * zaidCrops.length)];
            const zaidYield = baseYield * (0.6 + Math.random() * 0.3) * (1 + (Math.random() - 0.5) * variation);

            history.push({
                year,
                season: 'Zaid',
                cropType: zaidCrop,
                yieldPerHectare: parseFloat(zaidYield.toFixed(1)),
                totalYield: parseFloat((zaidYield * landArea).toFixed(1)),
                quality: zaidYield > baseYield * 0.8 ? 'Good' : zaidYield > baseYield * 0.6 ? 'Average' : 'Poor',
                rainfall: Math.floor(50 + Math.random() * 100), // 50-150mm
                irrigationUsed: true
            });
        }
    });

    return history;
};

/**
 * Calculate average yield from history
 */
export const calculateAverageYield = (yieldHistory: YieldRecord[]): number => {
    if (yieldHistory.length === 0) return 0;
    const sum = yieldHistory.reduce((acc, record) => acc + record.yieldPerHectare, 0);
    return parseFloat((sum / yieldHistory.length).toFixed(1));
};

/**
 * Calculate yield consistency score (0-100)
 */
export const calculateYieldConsistency = (yieldHistory: YieldRecord[]): number => {
    if (yieldHistory.length < 2) return 100;

    const avg = calculateAverageYield(yieldHistory);
    const variance = yieldHistory.reduce((acc, record) => {
        const diff = record.yieldPerHectare - avg;
        return acc + (diff * diff);
    }, 0) / yieldHistory.length;

    const stdDev = Math.sqrt(variance);
    const coefficientOfVariation = (stdDev / avg) * 100;

    // Lower CV = higher consistency
    // CV < 10% = excellent (95-100)
    // CV 10-20% = good (80-95)
    // CV 20-30% = moderate (60-80)
    // CV > 30% = poor (0-60)

    if (coefficientOfVariation < 10) return Math.floor(95 + Math.random() * 5);
    if (coefficientOfVariation < 20) return Math.floor(80 + (20 - coefficientOfVariation));
    if (coefficientOfVariation < 30) return Math.floor(60 + (30 - coefficientOfVariation) * 0.67);
    return Math.floor(Math.max(30, 60 - coefficientOfVariation));
};

/**
 * Determine yield trend
 */
export const determineYieldTrend = (yieldHistory: YieldRecord[]): 'INCREASING' | 'STABLE' | 'DECREASING' => {
    if (yieldHistory.length < 4) return 'STABLE';

    // Group by year and calculate average per year
    const yearlyAverages: { [key: number]: number } = {};
    yieldHistory.forEach(record => {
        if (!yearlyAverages[record.year]) {
            yearlyAverages[record.year] = 0;
        }
        yearlyAverages[record.year] += record.yieldPerHectare;
    });

    const years = Object.keys(yearlyAverages).map(Number).sort();
    const averages = years.map(year => yearlyAverages[year] / yieldHistory.filter(r => r.year === year).length);

    // Simple linear trend
    const firstHalf = averages.slice(0, Math.floor(averages.length / 2)).reduce((a, b) => a + b, 0) / Math.floor(averages.length / 2);
    const secondHalf = averages.slice(Math.floor(averages.length / 2)).reduce((a, b) => a + b, 0) / (averages.length - Math.floor(averages.length / 2));

    const change = ((secondHalf - firstHalf) / firstHalf) * 100;

    if (change > 8) return 'INCREASING';
    if (change < -8) return 'DECREASING';
    return 'STABLE';
};

/**
 * Generate loan application based on farmer profile
 */
export const generateLoanApplication = (
    recommendation: 'APPROVED' | 'REVIEW' | 'REJECTED',
    landArea: number
): LoanApplication => {
    const baseAmount = landArea * 1.2; // ~1.2L per hectare
    const requestedAmount = parseFloat((baseAmount + (Math.random() - 0.5) * baseAmount * 0.3).toFixed(2));

    const purposes = [
        'Purchase of seeds and fertilizers',
        'Irrigation system upgrade',
        'Farm equipment purchase',
        'Crop insurance and inputs',
        'Land development and soil improvement'
    ];

    const dates = ['2025-01-15', '2025-01-22', '2025-02-03', '2025-02-10', '2025-02-18'];

    return {
        appliedDate: dates[Math.floor(Math.random() * dates.length)],
        requestedAmount,
        purpose: purposes[Math.floor(Math.random() * purposes.length)],
        status: recommendation === 'APPROVED' ? 'APPROVED' : recommendation === 'REJECTED' ? 'REJECTED' : 'PENDING'
    };
};
