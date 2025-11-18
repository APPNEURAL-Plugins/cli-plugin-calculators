const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

const activityMap: Record<string, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athletic: 1.9,
};

export default {
  command: "calculators tdee",
  description: "Estimate TDEE by multiplying BMR by activity factor",
  async action(args: string[]) {
    console.log("[Calculators] Running tdee", args);
    const bmr = Number(getFlag(args, ["--bmr", "-b"])) || 0;
    const level = (getFlag(args, ["--activityLevel", "-l"]) || "sedentary").toLowerCase();
    const factor = activityMap[level] ?? 1.2;
    if (!bmr) {
      console.log("[Calculators] Provide --bmr and optional --activityLevel.");
      return;
    }
    const tdee = bmr * factor;
    console.log(`[Calculators] Input: bmr=${bmr}, activityLevel=${level}`);
    console.log(`[Calculators] Output: tdee=${tdee.toFixed(2)} kcal/day`);
    console.log("[Calculators] Steps: 1. Lookup activity multiplier. 2. Multiply with BMR.");
  },
};
