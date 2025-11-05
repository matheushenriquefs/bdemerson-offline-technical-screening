/**
 * @class OilRig
 * @summary Represents an oil rig with its operational parameters and capabilities.
 */
export class OilRig {
    /** Initial purchase price of the oil rig in USD. */
    public price = 1_000_000;
    
    /** Time required to drill a single well in days. */
    public drillingTime = 10;
    
    /** Time required to extract oil from a well in days. */
    public extractionTime = 10;
    
    /** Oil yield (barrels) per day during extraction. */
    public yield = 2500;
    
    /** Daily operational cost of the oil rig in USD. */
    public cost = 10_000;

    /**
     * Calculates the number of wells that can be drilled within the given period.
     * 
     * @param drillingPeriod
     * @returns The number of complete wells that can be drilled.
     * 
     * @description
     * - Each well requires both drilling and extraction time to complete.
     * - The calculation uses floor division to ensure only complete cycles are counted.
     */
    public countDrilledWells(drillingPeriod: number): number {
        return Math.floor(drillingPeriod / (this.drillingTime + this.extractionTime));
    }

    /**
     * Calculates the total number of days spent drilling (excluding extraction time).
     * 
     * @param drillingPeriod
     * @returns Total drilling days across all wells.
     */
    public countDrillingDays(drillingPeriod: number): number {
        return this.countDrilledWells(drillingPeriod) * this.drillingTime;
    }

    /**
     * Calculates the total number of barrels extracted during the drilling period.
     * 
     * @param drillingPeriod
     * @returns Total barrels extracted across all wells.
     * 
     * @description
     * - The calculation accounts for the yield per day and extraction time per well
     */
    public countExtractedBarrels(drillingPeriod: number): number {
        const extractionRate = this.yield / this.extractionTime;
        const drilledWells = this.countDrilledWells(drillingPeriod);

        /**
         * Each time the Oil Rig extracts barrels from the well, it's yield decrease.
         * If yield = 1000 and extractionTime = 10, then the Oil Drill can extract barrels at the rate of 0.1 per day.
         * The well will be dryed out in 10 days.
         * This formula assumes that the extraction rate is constant and repeats the same logic for each well.
         */
        return ((this.extractionTime * (this.yield + extractionRate)) / 2) * drilledWells;
    }
}