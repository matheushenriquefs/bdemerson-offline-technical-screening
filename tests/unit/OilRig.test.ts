import { describe, expect, it } from "vitest"
import { OilRig } from "../../src/entities/OilRig.ts";
import { DateHelper } from "../../src/helpers/DateHelper.ts";

describe("OilRig class", () => {
  it("should count wells, drilling days and barrels", () => {
    const oilRig = new OilRig();
    // 30 days
    const interval = DateHelper.intervalToDays(['0', '0', '30']);
    const expected = {
        drilledWells: 1,
        drillingDays: 10,
        extractedBarrels: 13750
    }

    const drilledWells = oilRig.countDrilledWells(interval);
    const drillingDays = oilRig.countDrillingDays(interval);
    const extractedBarrels = oilRig.countExtractedBarrels(interval);

    expect(drilledWells).toBe(expected.drilledWells);
    expect(drillingDays).toBe(expected.drillingDays);
    expect(extractedBarrels).toBe(expected.extractedBarrels);
  });
});
