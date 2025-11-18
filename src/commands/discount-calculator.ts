const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators discount",
  description: "Apply a percentage discount to a price",
  async action(args: string[]) {
    console.log("[Calculators] Running discount", args);
    const price = Number(getFlag(args, ["--price", "-p"])) || 0;
    const discount = Number(getFlag(args, ["--discount", "-d"])) || 0;
    if (!price) {
      console.log("[Calculators] Provide --price and --discount to compute the final price.");
      return;
    }
    const finalPrice = price - price * (discount / 100);
    console.log(`[Calculators] Input: price=${price}, discount=${discount}%`);
    console.log(`[Calculators] Output: finalPrice=${finalPrice.toFixed(2)}`);
    console.log("[Calculators] Steps: 1. Multiply price by discount/100. 2. Subtract from original price.");
  },
};
