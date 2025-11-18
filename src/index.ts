
import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

export default {
	name: "calculators",
	version: "0.1.0",
	install(cli: Command) {
		// Create 'tools' command if not present
		let toolsCmd = cli.commands.find(cmd => cmd.name() === "tools");
		if (!toolsCmd) {
			toolsCmd = cli.command("tools");
		}
		// Create 'calculate' subcommand under 'tools'
		let calculateCmd = toolsCmd.commands.find(cmd => cmd.name() === "calculate");
		if (!calculateCmd) {
			calculateCmd = toolsCmd.command("calculate");
		}
		registerCommands(calculateCmd, { prefix: "", plugin: "calculators" });
	},
};
