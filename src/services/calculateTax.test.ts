import { describe, it, expect } from 'vitest';
import { calculateTax } from './calculateTax';
import type { ApiTaxBracket } from '../types';

const mockBrackets: ApiTaxBracket[] = [
  { min: 0, max: 50197, rate: 0.15 },
  { min: 50197, max: 100392, rate: 0.205 },
  { min: 100392, max: 155625, rate: 0.26 },
  { min: 155625, max: 221708, rate: 0.29 },
  { min: 221708, rate: 0.33 },
];

describe('Tax Engine', () => {
  it('should return 0 for 0 income', () => {
    const result = calculateTax(0, mockBrackets);
    expect(result.totalTax).toBe(0);
    expect(result.effectiveRate).toBe(0);
  });

  it('should calculate correctly for $50,000 (First Bracket)', () => {
    const result = calculateTax(50000, mockBrackets);
    // 50,000 * 0.15 = 7,500
    expect(result.totalTax).toBe(7500);
  });

  it('should calculate correctly for $100,000 (Across two brackets)', () => {
    const result = calculateTax(100000, mockBrackets);
    expect(result.totalTax).toBeCloseTo(17739.16, 1);
  });

  it('should handle the top open-ended bracket ($1,000,000)', () => {
    const result = calculateTax(1000000, mockBrackets);
    // The fact that this doesn't crash proves your max: undefined logic works
    expect(result.totalTax).toBeGreaterThan(200000);
    expect(result.bands.length).toBe(5);
  });

  // --- Spec validation scenarios ---
  // 2022 tax year scenarios

  it('[spec] $0 salary → $0 tax', () => {
    const result = calculateTax(0, mockBrackets);
    expect(result.totalTax).toBe(0);
  });

  it('[spec] $50,000 salary → $7,500.00 tax', () => {
    const result = calculateTax(50000, mockBrackets);
    expect(result.totalTax).toBe(7500.0);
  });

  it('[spec] $100,000 salary → $17,739.17 tax', () => {
    const result = calculateTax(100000, mockBrackets);
    expect(result.totalTax).toBeCloseTo(17739.17, 2);
  });

  it('[spec] $1,234,567 salary → $385,587.65 tax', () => {
    const result = calculateTax(1234567, mockBrackets);
    expect(result.totalTax).toBeCloseTo(385587.65, 2);
  });

  // --- Edge / defensive cases ---

  it('should throw for negative salary', () => {
    expect(() => calculateTax(-1, mockBrackets)).toThrow('Income must be a non-negative number.');
  });

  it('should throw for NaN income', () => {
    expect(() => calculateTax(NaN, mockBrackets)).toThrow('Invalid income value');
  });

  it('should throw for Infinity income', () => {
    expect(() => calculateTax(Infinity, mockBrackets)).toThrow('Invalid income value');
  });

  it('should throw for empty brackets array', () => {
    expect(() => calculateTax(50000, [])).toThrow('Tax brackets must not be empty.');
  });
});
