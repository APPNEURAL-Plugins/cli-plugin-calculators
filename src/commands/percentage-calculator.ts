const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators percentage",
  description: "Calculate percentage of a value over a total",
  async action(args: string[]) {
    console.log("[Calculators] Running percentage", args);
    const value = Number(getFlag(args, ["--value", "-v"])) || 0;
    const total = Number(getFlag(args, ["--total", "-t"])) || 0;
    if (!total) {
      console.log("[Calculators] Provide --value and --total to compute percentage.");
      return;
    }
    const percent = (value / total) * 100;
    console.log(`[Calculators] Input: value=${value}, total=${total}`);
    console.log(`[Calculators] Output: percent=${percent.toFixed(2)}%`);
    console.log("[Calculators] Steps: 1. Divide value by total. 2. Multiply by 100.");
  },
};
