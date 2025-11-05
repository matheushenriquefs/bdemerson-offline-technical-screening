import { describe, expect, it } from "vitest"
import { RoiCalculator } from "../../src/RoiCalculator.ts";

describe("RoiCalculator class", () => {
  it("should return expected calculations", () => {
    const roiCalculator = new RoiCalculator();
    // 20 days
    const interval = ['0', '0', '20'];
    const expected = {
        cost: 1200000,
        drilledWells: 1,
        drillingDays: 10,
        extractedBarrels: 13750,
        profit: 1375000,
        netProfit: 175000,
        roi: '14.58%'
    };

    const result = roiCalculator.calculate(interval);

    expect(result).toMatchObject(expected);
  });
});
