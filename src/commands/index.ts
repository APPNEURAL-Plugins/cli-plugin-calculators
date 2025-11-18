import { Command } from "commander";

export function registerCommands(cli: Command, options: { prefix: string; plugin: string }) {

  cli
    .command(`anx tools ${options.prefix} gst <amount>`)
    .description("Calculate GST for a base amount.")
    .action((...args: unknown[]) => {
      console.log("Would run GST calculation with args:", args);
    });

  cli
    .command(`anx tools ${options.prefix} loan <principal> <term> [rate]`)
    .description("Estimate loan EMI breakdown.")
    .action((...args: unknown[]) => {
      console.log("Would run Loan calculation with args:", args);
    });

  cli
    .command(`anx tools ${options.prefix} discount <price> <percent>`)
    .description("Compute effective price after discount.")
    .action((...args: unknown[]) => {
      console.log("Would run Discount calculation with args:", args);
    });

}
