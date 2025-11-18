const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

export default {
  command: "calculators calorie",
  description: "Estimate BMR using Mifflin-St Jeor equation",
  async action(args: string[]) {
    console.log("[Calculators] Running calorie", args);
    const weight = Number(getFlag(args, ["--weight", "-w"])) || 0;
    const height = Number(getFlag(args, ["--height", "-h"])) || 0;
    const age = Number(getFlag(args, ["--age", "-a"])) || 0;
    const gender = (getFlag(args, ["--gender", "-g"]) || "male").toLowerCase();
    if (!weight || !height || !age) {
      console.log("[Calculators] Provide --weight, --height, and --age.");
      return;
    }
    const base = 10 * weight + 6.25 * height - 5 * age;
    const adjustment = gender === "male" ? 5 : -161;
    const bmr = base + adjustment;
    console.log(`[Calculators] Input: weight=${weight}kg, height=${height}cm, age=${age}, gender=${gender}`);
    console.log(`[Calculators] Output: bmr=${bmr.toFixed(2)} kcal/day`);
    console.log("[Calculators] Steps: 1. Apply Mifflin-St Jeor formula. 2. Add gender-specific constant.");
  },
};
