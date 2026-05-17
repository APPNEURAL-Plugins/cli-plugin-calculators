# APPNEURAL Calculators Plugin

## Project Overview

This plugin provides financial, mathematical, probability, and fitness calculators for the Appneural platform. It enables users to perform quick calculations and checks using intelligent commands.

## Benefits

- Perform financial and mathematical calculations instantly
- Automate routine checks and estimations
- Integrate with other plugins for advanced workflows
- Scalable for personal and enterprise use

## Installation

```bash
npm install @appneural/cli-plugin-calculators
```

## Available Commands (using anx tools)

| Command | Description |
| --- | --- |
| calculators gst | Compute GST amount and total on a base price |
| calculators tax | Estimate tax from income and rate |
| calculators discount | Apply a percentage discount to a price |
| calculators margin | Derive margin percentage from cost and selling price |
| calculators loan-emi | Calculate EMI for a loan using principal, rate, and tenure |
| calculators age | Determine age in years, months, and days from a birthdate |
| calculators bmi | Compute BMI and classify the category |
| calculators calorie | Estimate BMR using the Mifflin-St Jeor equation |
| calculators tdee | Multiply BMR by activity level to guess daily energy needs |
| calculators percentage | Determine what percent a value is of a total |
| calculators sales-tax | Add sales tax to a bill and show totals |
| calculators probability | Evaluate probability from favorable and total outcomes |
| calculators average | Average comma-separated numeric inputs |
| calculators days | Count full days between two dates |
| calculators hours | Measure hours between timestamps |

## Example Usage

```sh
# Compute GST
appneural tools calculators gst --amount 1200 --rate 18

# Estimate tax
appneural tools calculators tax --income 90000 --rate 15

# Apply discount
appneural tools calculators discount --price 200 --discount 20

# Calculate margin
appneural tools calculators margin --cost 120 --price 180

# Calculate loan EMI
appneural tools calculators loan-emi --principal 500000 --rate 10 --months 60

# Determine age
appneural tools calculators age --birthdate 1990-04-15

# Compute BMI
appneural tools calculators bmi --weight 70 --height 1.75

# Estimate BMR
appneural tools calculators calorie --weight 70 --height 175 --age 30 --gender female

# Calculate TDEE
appneural tools calculators tdee --bmr 1500 --activityLevel moderate

# Calculate percentage
appneural tools calculators percentage --value 45 --total 180

# Add sales tax
appneural tools calculators sales-tax --amount 500 --rate 8

# Evaluate probability
appneural tools calculators probability --favorable 3 --total 10

# Average numbers
appneural tools calculators average --numbers 10,20,30,40

# Count days between dates
appneural tools calculators days --start 2024-01-01 --end 2024-02-01

# Measure hours between timestamps
appneural tools calculators hours --start 2024-02-01T08:00 --end 2024-02-01T17:30
```

---
For more details, see the documentation or contact the maintainer.
