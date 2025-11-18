const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) {
      return args[i + 1];
    }
  }
  return undefined;
};

export default {
  command: "calculators gst",
  description: "Compute GST and total for a base amount",
  async action(args: string[]) {
    console.log("[Calculators] Running gst", args);
    const amount = Number(getFlag(args, ["--amount", "-a"])) || 0;
    const rate = Number(getFlag(args, ["--rate", "-r"])) || 0;
    if (!amount || !rate) {
      console.log("[Calculators] Provide --amount and --rate to calculate GST.");
      return;
    }
    const gst = amount * (rate / 100);
    const total = amount + gst;
    console.log(`[Calculators] Input: amount=${amount}, rate=${rate}%`);
    console.log(`[Calculators] Output: gst=${gst.toFixed(2)}, total=${total.toFixed(2)}`);
    console.log("[Calculators] Steps: 1. Multiply amount by rate/100. 2. Add GST to original amount.");
  },
};
