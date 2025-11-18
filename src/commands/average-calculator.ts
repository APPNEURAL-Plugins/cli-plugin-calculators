const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators average",
  description: "Compute average of comma-separated numbers",
  async action(args: string[]) {
    console.log("[Calculators] Running average", args);
    const numbersArg = getFlag(args, ["--numbers", "-n"]);
    if (!numbersArg) {
      console.log("[Calculators] Provide --numbers as comma-separated values.");
      return;
    }
    const numbers = numbersArg
      .split(/[,\s]+/)
      .map((token) => Number(token))
      .filter((value) => Number.isFinite(value));
    if (!numbers.length) {
      console.log("[Calculators] No valid numbers provided.");
      return;
    }
    const sum = numbers.reduce((total, value) => total + value, 0);
    const average = sum / numbers.length;
    console.log(`[Calculators] Input: numbers=${numbers.join(",")} `);
    console.log(`[Calculators] Output: average=${average.toFixed(2)}`);
    console.log("[Calculators] Steps: 1. Parse tokens into numbers. 2. Sum and divide by count.");
  },
};
