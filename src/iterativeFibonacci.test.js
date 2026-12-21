import { iterativeFibonacci } from './iterativeFibonacci'

describe('iterative Fibonacci', () => {
    test('returns a correct sequence of a passed int', () => {
        expect(iterativeFibonacci(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
    test('returns a correct fibonacci sequence of a passed int', () => {
        expect(iterativeFibonacci(13)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]);
    });
    test('returns [0] for passed 1', () => {
        expect(iterativeFibonacci(1)).toEqual([0]);
    });
    test('returns an empty array for 0', () => {
        expect(iterativeFibonacci(0)).toEqual([]);
    });
});