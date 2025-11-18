const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators probability",
  description: "Compute probability from favorable outcomes",
  async action(args: string[]) {
    console.log("[Calculators] Running probability", args);
    const favorable = Number(getFlag(args, ["--favorable", "-f"])) || 0;
    const total = Number(getFlag(args, ["--total", "-t"])) || 0;
    if (!total) {
      console.log("[Calculators] Provide --favorable and --total.");
      return;
    }
    const probability = favorable / total;
    console.log(`[Calculators] Input: favorable=${favorable}, total=${total}`);
    console.log(`[Calculators] Output: probability=${probability.toFixed(4)}`);
    console.log("[Calculators] Steps: 1. Divide favorable by total. 2. Return probability between 0 and 1.");
  },
};
