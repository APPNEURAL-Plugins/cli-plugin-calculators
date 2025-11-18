const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators tax",
  description: "Calculate tax owed on income",
  async action(args: string[]) {
    console.log("[Calculators] Running tax", args);
    const income = Number(getFlag(args, ["--income", "-i"])) || 0;
    const rate = Number(getFlag(args, ["--rate", "-r"])) || 0;
    if (!income || !rate) {
      console.log("[Calculators] Provide --income and --rate to compute tax.");
      return;
    }
    const tax = income * (rate / 100);
    console.log(`[Calculators] Input: income=${income}, rate=${rate}%`);
    console.log(`[Calculators] Output: tax=${tax.toFixed(2)}`);
    console.log("[Calculators] Steps: 1. Multiply income by the rate percentage. 2. Return the tax value.");
  },
};
