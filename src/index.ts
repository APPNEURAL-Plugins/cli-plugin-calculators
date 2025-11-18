
import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const program = new Command();
program.name("calculators").description("Calculator CLI").version("0.1.0");
registerCommands(program, { prefix: "calculators", plugin: "calculators" });

program.parse(process.argv);
