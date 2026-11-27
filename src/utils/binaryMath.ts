export interface DivisionStep {
  dividend: number;
  quotient: number;
  remainder: number;
}

export interface PositionalWeightStep {
  bit: number;
  power: number;
  weight: number;
  contribution: number;
}

export function decimalToBinarySteps(decimalValue: number): {
  binary: string;
  steps: DivisionStep[];
} {
  if (!Number.isInteger(decimalValue) || decimalValue < 0) {
    throw new Error('Decimal input must be a non-negative integer.');
  }

  if (decimalValue === 0) {
    return {
      binary: '0',
      steps: [{ dividend: 0, quotient: 0, remainder: 0 }],
    };
  }

  const steps: DivisionStep[] = [];
  let current = decimalValue;

  while (current > 0) {
    const quotient = Math.floor(current / 2);
    const remainder = current % 2;
    steps.push({ dividend: current, quotient, remainder });
    current = quotient;
  }

  const binary = steps
    .map((step) => String(step.remainder))
    .reverse()
    .join('');

  return { binary, steps };
}

export function binaryToDecimalSteps(binaryString: string): {
  decimal: number;
  steps: PositionalWeightStep[];
} {
  const cleaned = binaryString.trim();
  if (!/^[01]+$/.test(cleaned)) {
    throw new Error('Binary input must contain only 0 and 1 digits.');
  }

  const length = cleaned.length;
  const steps: PositionalWeightStep[] = [];
  let decimal = 0;

  for (let i = 0; i < length; i++) {
    const bit = cleaned[i] === '1' ? 1 : 0;
    const power = length - 1 - i;
    const weight = 2 ** power;
    const contribution = bit * weight;
    decimal += contribution;
    steps.push({ bit, power, weight, contribution });
  }

  return { decimal, steps };
}
