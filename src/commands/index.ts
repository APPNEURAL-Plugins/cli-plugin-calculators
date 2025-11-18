import chalk from "chalk";
import { Command } from "commander";

const DEFAULT_GST_RATE = 18;
const DEFAULT_LOAN_RATE = 9.5;
type GstOptionValues = { rate?: string };
type LoanOptionValues = { rate?: string; unit?: string };
const numberFormatter = new Intl.NumberFormat(undefined, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function parsePositiveNumber(value: string, label: string): number {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid ${label}: "${value}" is not a number.`);
  }

  if (parsed <= 0) {
    throw new Error(`Invalid ${label}: value must be greater than zero.`);
  }

  return parsed;
}

function parsePercentage(value: string, label: string): number {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid ${label}: "${value}" is not a number.`);
  }

  if (parsed < 0) {
    throw new Error(`Invalid ${label}: percentage cannot be negative.`);
  }

  return parsed;
}

function formatAmount(value: number): string {
  return numberFormatter.format(value);
}

function handleError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(chalk.red(`[calculators] ${message}`));
  process.exitCode = 1;
}

export function registerCommands(cli: Command, options: { prefix: string; plugin: string }) {
  cli
    .command(`tools ${options.prefix} gst <amount>`)
    .description("Calculate GST for a base amount.")
    .option("-r, --rate <rate>", "GST percentage to apply", DEFAULT_GST_RATE.toString())
    .action((amount: string, command: Command) => {
      try {
        const actionOptions = command.opts<GstOptionValues>();
        const baseAmount = parsePositiveNumber(amount, "amount");
        const gstRate = parsePercentage(actionOptions.rate ?? DEFAULT_GST_RATE.toString(), "rate");

        const gstAmount = (baseAmount * gstRate) / 100;
        const total = baseAmount + gstAmount;

        console.log(chalk.bold("GST Breakdown"));
        console.log(`${chalk.gray("Base Amount".padEnd(18))}: ${formatAmount(baseAmount)}`);
        console.log(`${chalk.gray(`GST (${gstRate}%)`.padEnd(18))}: ${formatAmount(gstAmount)}`);
        console.log(`${chalk.gray("Total".padEnd(18))}: ${chalk.green(formatAmount(total))}`);
      } catch (error) {
        handleError(error);
      }
    });

  cli
    .command(`tools ${options.prefix} loan <principal> <term> [rate]`)
    .description("Estimate loan EMI breakdown. Term is in months by default.")
    .option("-u, --unit <unit>", `Term unit ("months" | "years")`, "months")
    .action((principal: string, term: string, rate: string | undefined, command: Command) => {
      try {
        const actionOptions = command.opts<LoanOptionValues>();
        const loanPrincipal = parsePositiveNumber(principal, "principal");
        const termValue = parsePositiveNumber(term, "term");
        const annualRate = parsePercentage(rate ?? actionOptions.rate ?? DEFAULT_LOAN_RATE.toString(), "rate");

        const termUnit = (actionOptions.unit ?? "months").toLowerCase();
        const totalMonths = termUnit.startsWith("year") ? termValue * 12 : termValue;
        const roundedMonths = Math.round(totalMonths);
        if (Math.abs(roundedMonths - totalMonths) > 0.0001) {
          console.warn(chalk.yellow("Term value was rounded to the nearest whole month."));
        }

        if (roundedMonths <= 0) {
          throw new Error("Loan term must be at least 1 month.");
        }

        const monthlyRate = annualRate / 12 / 100;

        const emi =
          monthlyRate === 0
            ? loanPrincipal / roundedMonths
            : (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, roundedMonths)) /
              (Math.pow(1 + monthlyRate, roundedMonths) - 1);

        const totalPayment = emi * roundedMonths;
        const interestPaid = totalPayment - loanPrincipal;

        console.log(chalk.bold("Loan EMI Estimate"));
        console.log(`${chalk.gray("Principal".padEnd(18))}: ${formatAmount(loanPrincipal)}`);
        console.log(`${chalk.gray("Rate (annual)".padEnd(18))}: ${annualRate.toFixed(2)}%`);
        console.log(`${chalk.gray("Term".padEnd(18))}: ${roundedMonths} months`);
        console.log(`${chalk.gray("Monthly EMI".padEnd(18))}: ${chalk.green(formatAmount(emi))}`);
        console.log(`${chalk.gray("Total Interest".padEnd(18))}: ${formatAmount(interestPaid)}`);
        console.log(`${chalk.gray("Total Paid".padEnd(18))}: ${formatAmount(totalPayment)}`);
      } catch (error) {
        handleError(error);
      }
    });

  cli
    .command(`tools ${options.prefix} discount <price> <percent>`)
    .description("Compute effective price after discount.")
    .action((price: string, percent: string) => {
      try {
        const basePrice = parsePositiveNumber(price, "price");
        const discountPercent = parsePercentage(percent, "percent");

        if (discountPercent >= 100) {
          throw new Error("Discount percent must be less than 100.");
        }

        const discountAmount = (basePrice * discountPercent) / 100;
        const finalPrice = basePrice - discountAmount;

        console.log(chalk.bold("Discount Calculation"));
        console.log(`${chalk.gray("Original Price".padEnd(18))}: ${formatAmount(basePrice)}`);
        console.log(`${chalk.gray(`Discount (${discountPercent}%)`.padEnd(18))}: -${formatAmount(discountAmount)}`);
        console.log(`${chalk.gray("Final Price".padEnd(18))}: ${chalk.green(formatAmount(finalPrice))}`);
      } catch (error) {
        handleError(error);
      }
    });
}
