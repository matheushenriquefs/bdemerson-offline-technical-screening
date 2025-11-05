import { OilRig } from "./entities/OilRig.ts";
import { DateHelper } from "./helpers/DateHelper.ts";
import { oil } from "./constants/commodities.ts";
import { minimumDrillingPeriod } from "./constants/oil.ts";

/**
 * Calculator for Return on Investment (ROI) of oil rig operations.
 * 
 * @class RoiCalculator
 * @summary Calculates profitability metrics for oil rig drilling operations.
 */
export class RoiCalculator {
    /**
     * Calculates ROI and related metrics for an oil rig operation.
     * 
     * @param interval - Time interval as [years, months, days].
     * @returns Object containing cost, production, and ROI metrics.
     * 
     * @throws Throws error if drilling period is less than minimum required period.
     * 
     * @description
     * Performs ROI analysis including:
     * - Total costs (rig purchase + daily operational costs)
     * - Production metrics (wells drilled, barrels extracted)
     * - Profitability calculations (gross profit, net profit, ROI percentage)
     */
    public calculate(interval: string[]): {
        cost: number;
        drilledWells: number;
        drillingDays: number;
        extractedBarrels: number;
        profit: number;
        netProfit: number;
        roi: string;
    } {
        const drillingPeriod = DateHelper.intervalToDays(interval);

        if (drillingPeriod < minimumDrillingPeriod) {
            throw new Error(`Drilling period should be at least ${minimumDrillingPeriod} days.`);
        }

        const oilRig = new OilRig();
        
        // Calculate total cost: initial purchase price + daily operational costs
        const cost = oilRig.price + (oilRig.cost * drillingPeriod);
        
        // Calculate production metrics
        const drilledWells = oilRig.countDrilledWells(drillingPeriod);
        const drillingDays = oilRig.countDrillingDays(drillingPeriod);
        const extractedBarrels = oilRig.countExtractedBarrels(drillingPeriod);

        // Calculate profitability metrics
        const profit = extractedBarrels * oil.price;
        const netProfit = profit - cost;
        const roi = (netProfit / cost) * 100;
        const formattedRoi = roi.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }) + '%';

        return {
            cost,
            drilledWells,
            drillingDays,
            extractedBarrels,
            profit,
            netProfit,
            roi: formattedRoi,
        };
    }
}
