

import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
	name: "calculators",
	version: "0.1.0",
	install(cli: Command) {
		// Create 'tools' command if not present
		let toolsCmd = cli.commands.find((cmd: Command) => cmd.name() === "tools");
		if (!toolsCmd) {
			toolsCmd = cli.command("tools");
		}
		// Create 'calculator' subcommand under 'tools' (category-based)
		let calculatorCmd = toolsCmd.commands.find((cmd: Command) => cmd.name() === "calculator");
		if (!calculatorCmd) {
			calculatorCmd = toolsCmd.command("calculator");
		}
		registerCommands(calculatorCmd, { prefix: "", plugin: "calculators" });
	},
};

export default plugin;
