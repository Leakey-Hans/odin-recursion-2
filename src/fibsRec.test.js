import { fibsRec} from './fibsRec'

describe('recursive fibonacci', () => {
    test('returns a correct sequence of a passed int', () => {
        expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
    test('returns a correct fibonacci sequence of a passed int', () => {
        expect(fibsRec(13)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]);
    });
    test('returns [0] for passed 1', () => {
        expect(fibsRec(1)).toEqual([0]);
    });
    test('returns an empty array for 0', () => {
        expect(fibsRec(0)).toEqual([]);
    });
});