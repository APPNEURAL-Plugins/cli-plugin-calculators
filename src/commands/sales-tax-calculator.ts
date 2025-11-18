const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators sales-tax",
  description: "Compute sales tax and total",
  async action(args: string[]) {
    console.log("[Calculators] Running sales-tax", args);
    const amount = Number(getFlag(args, ["--amount", "-a"])) || 0;
    const rate = Number(getFlag(args, ["--rate", "-r"])) || 0;
    if (!amount || !rate) {
      console.log("[Calculators] Provide --amount and --rate to calculate sales tax.");
      return;
    }
    const tax = amount * (rate / 100);
    const total = amount + tax;
    console.log(`[Calculators] Input: amount=${amount}, rate=${rate}%`);
    console.log(`[Calculators] Output: tax=${tax.toFixed(2)}, total=${total.toFixed(2)}`);
    console.log("[Calculators] Steps: 1. Multiply amount by rate/100. 2. Add tax to amount.");
  },
};
