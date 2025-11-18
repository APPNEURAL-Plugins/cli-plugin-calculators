const getFlag = (args: string[], flags: string[]) => {
  for (let i = 0; i < args.length; i += 1) {
    if (flags.includes(args[i]) && i + 1 < args.length) return args[i + 1];
  }
  return undefined;
};

const diffParts = (from: Date, to: Date) => {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();
  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
};

export default {
  command: "calculators age",
  description: "Calculate age from birthdate",
  async action(args: string[]) {
    console.log("[Calculators] Running age", args);
    const birthdate = getFlag(args, ["--birthdate", "-b"]);
    if (!birthdate) {
      console.log("[Calculators] Provide --birthdate in YYYY-MM-DD format.");
      return;
    }
    const date = new Date(birthdate);
    if (Number.isNaN(date.getTime())) {
      console.log("[Calculators] Invalid birthdate provided.");
      return;
    }
    const today = new Date();
    const parts = diffParts(date, today);
    console.log(`[Calculators] Input: birthdate=${birthdate}`);
    console.log(`[Calculators] Output: ${parts.years} years, ${parts.months} months, ${parts.days} days`);
    console.log("[Calculators] Steps: 1. Compute year/month/day difference. 2. Adjust for negative remainders.");
  },
};
