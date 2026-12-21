# JavaScript Recursion – Fibonacci & Merge Sort

This project is part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum. It focuses on understanding recursion and applying it to solve problems involving the Fibonacci sequence and sorting algorithms.

The main goal was to strengthen my understanding of recursive thinking, base cases, recursive calls, and how larger problems can be broken down into smaller, manageable problems.

## Exercises

### 1. Fibonacci Sequence

Implemented two functions that generate a specified number of terms from the Fibonacci sequence.

- **`iterativeFibonacci(num)`** – Uses iteration (loops) to generate the sequence.
- **`fibsRec(n)`** – Uses recursion to generate the same sequence.

Example:

```javascript
iterativeFibonacci(8);
// [0, 1, 1, 2, 3, 5, 8, 13]

fibsRec(8);
// [0, 1, 1, 2, 3, 5, 8, 13]
```

### 2. Merge Sort

Implemented **`mergeSort(array)`**, a recursive sorting algorithm that follows the divide-and-conquer approach.

The function:
- Splits an array into smaller halves.
- Recursively sorts each half.
- Merges the sorted halves into a single sorted array.
- Continues until the entire array is sorted.

Example:

```javascript
mergeSort([3, 2, 1, 13, 8, 5, 0, 1]);
// [0, 1, 1, 2, 3, 5, 8, 13]
```

## Testing – Test-Driven Development (TDD)

This project was implemented using **Test-Driven Development (TDD)** with Jest.

Rather than relying solely on manual testing, I wrote automated tests for each function to verify its expected behavior.

Each function has its own dedicated test cases, covering different inputs and edge cases.

The tests help ensure that:
- Both Fibonacci implementations return the correct sequence.
- Recursive functions handle their base cases correctly.
- Merge sort handles empty arrays and single-element arrays.
- Arrays are correctly sorted, including those containing duplicate numbers.
- The functions behave as expected with different input sizes.

## Technologies Used

- JavaScript (ES6+)
- Node.js
- Jest (Testing Framework)
- Git & GitHub

## What I Learned

Through these exercises, I gained practical experience with:

- Understanding recursion and how recursive calls work.
- Identifying base cases and preventing infinite recursion.
- Understanding how the call stack handles recursive function calls.
- Comparing iterative and recursive approaches to solving the same problem.
- Applying the divide-and-conquer strategy through merge sort.
- Breaking complex problems into smaller subproblems.
- Writing automated tests and applying Test-Driven Development (TDD).

## Key Takeaway

This exercise helped me understand that recursion is not simply a function calling itself. It is a way of breaking down a problem into smaller versions of the same problem until a simple condition is reached.

Implementing both Fibonacci and merge sort gave me a better appreciation of how recursion can be applied to solve different types of problems.

---

**Part of [The Odin Project – JavaScript Curriculum](https://www.theodinproject.com/lessons/javascript-recursion).**