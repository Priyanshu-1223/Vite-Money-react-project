import React, { useState } from "react";
import {
  Calculator as CalcIcon,
  TrendingUp,
  Target,
  Zap,
} from "lucide-react";

function Calculator() {
  const [calculatorType, setCalculatorType] = useState("savings");

  // Savings Goal Calculator
  const [goalAmount, setGoalAmount] = useState(500);
  const [currentSavings, setCurrentSavings] = useState(0);
  const [weeklySavings, setWeeklySavings] = useState(20);

  // Weekly Budget Calculator
  const [weeklyIncome, setWeeklyIncome] = useState(100);
  const [savingsPercent, setSavingsPercent] = useState(50);

  // Safe calculations
  const remainingAmount = Math.max(goalAmount - currentSavings, 0);
  const weeksNeeded =
    weeklySavings > 0 ? Math.ceil(remainingAmount / weeklySavings) : 0;
  const monthsNeeded = (weeksNeeded / 4.33).toFixed(1);

  const savingsAmount = (weeklyIncome * savingsPercent) / 100;
  const spendingAmount = (weeklyIncome * 30) / 100;
  const emergencyAmount = (weeklyIncome * 20) / 100;
  const yearlyTotal = savingsAmount * 52;

  const progressPercent =
    goalAmount > 0 ? Math.min((currentSavings / goalAmount) * 100, 100) : 0;

  return (
    <div style={{ paddingTop: "7rem" }}>
      {/* Header */}
      <section style={{ textAlign: "center", padding: "3rem 1rem" }}>
        <CalcIcon size={48} />
        <h1>Savings Calculator</h1>
        <p>
          Plan your savings goals and budget in a simple, teen-friendly way.
        </p>
      </section>

      {/* Calculator Selector */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <button onClick={() => setCalculatorType("savings")}>
          <Target size={18} /> Savings Goal
        </button>
        <button onClick={() => setCalculatorType("budget")}>
          <Zap size={18} /> Weekly Budget
        </button>
      </div>

      {/* Savings Calculator */}
      {calculatorType === "savings" && (
        <section style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2>Savings Goal</h2>

          <label>
            Goal Amount ($)
            <input
              type="number"
              value={goalAmount}
              min="0"
              onChange={(e) => setGoalAmount(Number(e.target.value))}
            />
          </label>

          <label>
            Current Savings ($)
            <input
              type="number"
              value={currentSavings}
              min="0"
              onChange={(e) => setCurrentSavings(Number(e.target.value))}
            />
          </label>

          <label>
            Weekly Savings ($)
            <input
              type="number"
              value={weeklySavings}
              min="0"
              onChange={(e) => setWeeklySavings(Number(e.target.value))}
            />
          </label>

          <p>Progress: {progressPercent.toFixed(0)}%</p>
          <p>Remaining: ${remainingAmount}</p>
          <p>Time Needed: {weeksNeeded} weeks (~{monthsNeeded} months)</p>
        </section>
      )}

      {/* Budget Calculator */}
      {calculatorType === "budget" && (
        <section style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2>Weekly Budget</h2>

          <label>
            Weekly Income ($)
            <input
              type="number"
              value={weeklyIncome}
              min="0"
              onChange={(e) => setWeeklyIncome(Number(e.target.value))}
            />
          </label>

          <label>
            Savings Percentage: {savingsPercent}%
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={savingsPercent}
              onChange={(e) => setSavingsPercent(Number(e.target.value))}
            />
          </label>

          <p>Savings: ${savingsAmount.toFixed(2)}</p>
          <p>Spending: ${spendingAmount.toFixed(2)}</p>
          <p>Emergency Fund: ${emergencyAmount.toFixed(2)}</p>
          <p>Yearly Savings: ${yearlyTotal.toLocaleString()}</p>
        </section>
      )}

      {/* Tips */}
      <section style={{ padding: "3rem 1rem", textAlign: "center" }}>
        <TrendingUp size={32} />
        <h2>Saving Tips</h2>
        <p>Start small, stay consistent, and track your progress weekly.</p>
      </section>
    </div>
  );
}

export default Calculator;
