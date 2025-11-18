const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators margin",
  description: "Compute margin percentage from cost and price",
  async action(args: string[]) {
    console.log("[Calculators] Running margin", args);
    const cost = Number(getFlag(args, ["--cost", "-c"])) || 0;
    const price = Number(getFlag(args, ["--price", "-p"])) || 0;
    if (!cost || !price) {
      console.log("[Calculators] Provide --cost and --price to compute margin.");
      return;
    }
    const margin = ((price - cost) / price) * 100;
    console.log(`[Calculators] Input: cost=${cost}, price=${price}`);
    console.log(`[Calculators] Output: margin=${margin.toFixed(2)}%`);
    console.log("[Calculators] Steps: 1. Subtract cost from price. 2. Divide by price and convert to percentage.");
  },
};
