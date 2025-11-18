const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

const diffDays = (start: Date, end: Date) => {
  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = end.getTime() - start.getTime();
  return Math.floor(diff / msPerDay);
};

export default {
  command: "calculators days",
  description: "Count whole days between two dates",
  async action(args: string[]) {
    console.log("[Calculators] Running days", args);
    const start = getFlag(args, ["--start", "-s"]);
    const end = getFlag(args, ["--end", "-e"]);
    if (!start || !end) {
      console.log("[Calculators] Provide --start and --end dates in YYYY-MM-DD.");
      return;
    }
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      console.log("[Calculators] Invalid dates provided.");
      return;
    }
    const days = diffDays(startDate, endDate);
    console.log(`[Calculators] Input: start=${start}, end=${end}`);
    console.log(`[Calculators] Output: days=${days}`);
    console.log("[Calculators] Steps: 1. Convert to timestamps. 2. Subtract and divide by ms per day.");
  },
};
