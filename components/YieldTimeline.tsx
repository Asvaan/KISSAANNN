import React from 'react';
import { TrendingUp, TrendingDown, Minus, Droplets, Sprout } from 'lucide-react';
import { YieldRecord } from '../types';

interface YieldTimelineProps {
    yieldHistory: YieldRecord[];
    landArea: number;
}

const YieldTimeline: React.FC<YieldTimelineProps> = ({ yieldHistory, landArea }) => {
    if (!yieldHistory || yieldHistory.length === 0) {
        return (
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 text-center">
                <p className="text-sm text-slate-400 font-medium">No yield history available</p>
            </div>
        );
    }

    // Group by year
    const yearlyData: { [key: number]: YieldRecord[] } = {};
    yieldHistory.forEach(record => {
        if (!yearlyData[record.year]) {
            yearlyData[record.year] = [];
        }
        yearlyData[record.year].push(record);
    });

    const years = Object.keys(yearlyData).map(Number).sort();
    const maxYield = Math.max(...yieldHistory.map(r => r.yieldPerHectare));

    const getQualityColor = (quality: string) => {
        switch (quality) {
            case 'Excellent': return 'bg-emerald-500';
            case 'Good': return 'bg-blue-500';
            case 'Average': return 'bg-yellow-500';
            case 'Poor': return 'bg-red-500';
            default: return 'bg-slate-400';
        }
    };

    const getSeasonIcon = (season: string) => {
        switch (season) {
            case 'Kharif': return '🌾';
            case 'Rabi': return '🌱';
            case 'Zaid': return '🥬';
            default: return '🌿';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Yield History</h3>
                    <p className="text-xs text-slate-400 font-medium mt-1">{yieldHistory.length} seasons analyzed • {landArea} hectares</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-slate-600 font-medium">Excellent</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <span className="text-slate-600 font-medium">Good</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                        <span className="text-slate-600 font-medium">Average</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-slate-600 font-medium">Poor</span>
                    </div>
                </div>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
                {years.map((year, yearIndex) => (
                    <div key={year} className="space-y-3">
                        {/* Year Header */}
                        <div className="flex items-center gap-3">
                            <div className="text-sm font-black text-slate-900 uppercase tracking-wider">{year}</div>
                            <div className="flex-1 h-px bg-slate-200" />
                        </div>

                        {/* Seasons for this year */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {yearlyData[year].map((record, seasonIndex) => (
                                <div
                                    key={`${year}-${record.season}-${seasonIndex}`}
                                    className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-emerald-200 hover:shadow-lg transition-all group"
                                >
                                    {/* Season Header */}
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-2xl">{getSeasonIcon(record.season)}</span>
                                            <div>
                                                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">{record.season}</div>
                                                <div className="text-[10px] text-slate-400 font-medium">{record.cropType}</div>
                                            </div>
                                        </div>
                                        <div className={`w-3 h-3 rounded-full ${getQualityColor(record.quality)}`} />
                                    </div>

                                    {/* Yield Bar */}
                                    <div className="mb-4">
                                        <div className="flex items-end justify-between mb-2">
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Yield/Hectare</span>
                                            <span className="text-lg font-black text-slate-900">{record.yieldPerHectare} <span className="text-xs text-slate-400 font-medium">q/ha</span></span>
                                        </div>
                                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${getQualityColor(record.quality)} transition-all duration-500 group-hover:opacity-80`}
                                                style={{ width: `${(record.yieldPerHectare / maxYield) * 100}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <Droplets size={14} className="text-blue-500" />
                                            <div>
                                                <div className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">Rainfall</div>
                                                <div className="text-xs font-bold text-slate-900">{record.rainfall}mm</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Sprout size={14} className="text-emerald-500" />
                                            <div>
                                                <div className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">Total</div>
                                                <div className="text-xs font-bold text-slate-900">{record.totalYield.toFixed(1)}q</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Irrigation Badge */}
                                    {record.irrigationUsed && (
                                        <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 bg-blue-50 rounded-lg">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                            <span className="text-[9px] font-bold text-blue-700 uppercase tracking-wider">Irrigated</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default YieldTimeline;
