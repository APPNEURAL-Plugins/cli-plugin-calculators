

import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
	name: "calculators",
	version: "0.1.0",
	install(cli: Command) {
		// Create 'tools' command if not present
		// Create 'calculator' subcommand under 'tools' (category-based)
		registerCommands(cli, { prefix: "", plugin: "calculators" });
	},
};

export default plugin;
