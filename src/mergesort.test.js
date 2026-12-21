import { mergeSort } from "./mergesort";

describe('merge sort', () => {
    test('return empty array when empty array is passed', () => {
        expect(mergeSort([])).toEqual([]);
    });
    test('return single elem array when only one array elem is passed', () => {
        expect(mergeSort([73])).toEqual([73]);
    });
    test('expect a sorted array back when a sorted one is passed', () => {
        expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    });
    test('return sorted array when unsorted array is passed', () => {
        expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
    test('return a sorted array when unsorted with two digit nums array is passed', () => {
        expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
    });
});