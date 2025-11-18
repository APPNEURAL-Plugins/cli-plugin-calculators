const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

const categorize = (value: number) => {
  if (value < 18.5) return "underweight";
  if (value < 25) return "normal";
  return "overweight";
};

export default {
  command: "calculators bmi",
  description: "Calculate BMI and categorize",
  async action(args: string[]) {
    console.log("[Calculators] Running bmi", args);
    const weight = Number(getFlag(args, ["--weight", "-w"])) || 0;
    const height = Number(getFlag(args, ["--height", "-h"])) || 0;
    if (!weight || !height) {
      console.log("[Calculators] Provide --weight (kg) and --height (m).");
      return;
    }
    const bmi = weight / (height * height);
    const category = categorize(bmi);
    console.log(`[Calculators] Input: weight=${weight}kg, height=${height}m`);
    console.log(`[Calculators] Output: bmi=${bmi.toFixed(2)}, category=${category}`);
    console.log("[Calculators] Steps: 1. Divide weight by square of height. 2. Map value to category.");
  },
};
