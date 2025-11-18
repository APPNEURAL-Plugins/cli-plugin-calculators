const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators hours",
  description: "Calculate hours between two timestamps",
  async action(args: string[]) {
    console.log("[Calculators] Running hours", args);
    const start = getFlag(args, ["--start", "-s"]);
    const end = getFlag(args, ["--end", "-e"]);
    if (!start || !end) {
      console.log("[Calculators] Provide --start and --end timestamps (ISO or hh:mm)." );
      return;
    }
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      console.log("[Calculators] Invalid start or end timestamp.");
      return;
    }
    const hours = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60);
    console.log(`[Calculators] Input: start=${start}, end=${end}`);
    console.log(`[Calculators] Output: hours=${hours.toFixed(2)}`);
    console.log("[Calculators] Steps: 1. Parse timestamps. 2. Compute difference in ms and convert to hours.");
  },
};
