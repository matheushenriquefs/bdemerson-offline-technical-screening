import { Prompt } from "@poppinss/prompts";
import { cliui } from "@poppinss/cliui";
import string from "@poppinss/utils/string";
import { RoiCalculator } from "./RoiCalculator.ts";

const prompt = new Prompt();
const ui = cliui();
const instructions = ui.instructions();
const table = ui.table();

ui.logger.info("Enter the drilling period as a comma-separated list: [years, months, days]");
ui.logger.info("Examples:");

instructions
  .add(`${ui.colors.green("0,0,20")} -> 20 days`)
  .add(`${ui.colors.green("1,6,20")} -> 1 year, 6 months, and 20 days`)
  .render();

const interval = await prompt.list("Enter drilling period:");
const roiCalculator = new RoiCalculator();
const result = roiCalculator.calculate(interval);

const header = Object.keys(result)
    .map((v) => {
        const value = string.pascalCase(v);

        return ui.colors.yellow(value);
    });

const row = Object.values(result)
    .map((v) => {
        const value = String(v);

        return ui.colors.green(value);
    });

table
  .head(header)
  .row(row)
  .render();
