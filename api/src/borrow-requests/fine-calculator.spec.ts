
import { describe, it, expect } from '@jest/globals';
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('should return zero when a book is returned on time', () => {
    const dueDate = new Date('2026-12-01T10:00:00');
    const returnDate = new Date('2026-12-01T10:00:00');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('should calculate a fine for a late return', () => {
    const dueDate = new Date('2026-12-01T10:00:00');
    const returnDate = new Date('2026-12-04T10:00:00');

    expect(calculateFine(dueDate, returnDate)).toBe(30);
  });
});
