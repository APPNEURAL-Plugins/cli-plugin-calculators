const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators loan-emi",
  description: "Estimate loan EMI from principal, rate, and tenure",
  async action(args: string[]) {
    console.log("[Calculators] Running loan-emi", args);
    const principal = Number(getFlag(args, ["--principal", "-p"])) || 0;
    const rate = Number(getFlag(args, ["--rate", "-r"])) || 0;
    const months = Number(getFlag(args, ["--months", "-m"])) || 0;
    if (!principal || !rate || !months) {
      console.log("[Calculators] Provide --principal, --rate, and --months to compute EMI.");
      return;
    }
    const monthlyRate = rate / 12 / 100;
    const top = principal * monthlyRate * Math.pow(1 + monthlyRate, months);
    const bottom = Math.pow(1 + monthlyRate, months) - 1;
    const emi = bottom === 0 ? principal / months : top / bottom;
    console.log(`[Calculators] Input: principal=${principal}, rate=${rate}%, months=${months}`);
    console.log(`[Calculators] Output: emi=${emi.toFixed(2)}`);
    console.log("[Calculators] Steps: 1. Convert annual rate to monthly. 2. Apply EMI formula using compounding factor.");
  },
};
