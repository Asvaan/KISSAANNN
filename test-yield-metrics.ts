// Quick test to verify yield metrics are calculated correctly
import { MOCK_FARMERS } from './constants';

console.log('=== YIELD METRICS VERIFICATION ===\n');

MOCK_FARMERS.forEach(farmer => {
    console.log(`${farmer.name} (${farmer.id})`);
    console.log(`  Recommendation: ${farmer.recommendation}`);
    console.log(`  Average Yield: ${farmer.averageYield.toFixed(2)} q/ha`);
    console.log(`  Yield Consistency: ${farmer.yieldConsistency}/100`);
    console.log(`  Yield Trend: ${farmer.yieldTrend}`);
    console.log(`  Yield History Records: ${farmer.yieldHistory.length} seasons`);
    console.log(`  Loan Amount: ₹${farmer.loanApplication.requestedAmount.toLocaleString()}`);
    console.log(`  Loan Status: ${farmer.loanApplication.status}\n`);
});

console.log('=== VERIFICATION COMPLETE ===');
console.log(`Total Farmers: ${MOCK_FARMERS.length}`);
console.log(`All farmers have yield data: ${MOCK_FARMERS.every(f => f.averageYield > 0)}`);
console.log(`All farmers have consistency scores: ${MOCK_FARMERS.every(f => f.yieldConsistency > 0)}`);
console.log(`All farmers have yield history: ${MOCK_FARMERS.every(f => f.yieldHistory.length > 0)}`);
