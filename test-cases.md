# Stone Game V - Test Cases

## Basic Examples (From Problem Statement)

### Test Case 1
```
Input: [6,2,3,4,5,5]
Expected Output: 18
Explanation: 
- Round 1: [6,2,3] vs [4,5,5] → 11 vs 14 → Keep [6,2,3] → Score: 11
- Round 2: [6] vs [2,3] → 6 vs 5 → Keep [2,3] → Score: 11 + 5 = 16  
- Round 3: [2] vs [3] → 2 vs 3 → Keep [2] → Score: 16 + 2 = 18
```

### Test Case 2
```
Input: [7,7,7,7,7,7,7]
Expected Output: 28
Explanation: All stones equal, Alice can make optimal divisions to maximize score.
```

### Test Case 3
```
Input: [4]
Expected Output: 0
Explanation: Only one stone, no divisions possible.
```

## Edge Cases

### Test Case 4 - Two Stones
```
Input: [3,5]
Expected Output: 3
Explanation: Alice divides into [3] vs [5], Bob throws away [5], Alice gets 3.
```

### Test Case 5 - Two Equal Stones
```
Input: [5,5]
Expected Output: 5
Explanation: Alice divides into [5] vs [5], equal sums so Alice chooses to keep either one.
```

### Test Case 6 - Three Stones Ascending
```
Input: [1,2,3]
Expected Output: 3
Explanation: Alice divides [1] vs [2,3], Bob throws away [2,3], Alice gets 1.
Or [1,2] vs [3], Bob throws away [3], Alice gets 3. Optimal is 3.
```

### Test Case 7 - Three Stones Descending  
```
Input: [3,2,1]
Expected Output: 3
Explanation: Symmetric to ascending case, optimal score is 3.
```

### Test Case 8 - Four Equal Stones
```
Input: [2,2,2,2]
Expected Output: 4
Explanation: Multiple rounds with equal divisions, Alice can optimize to get 4.
```

## Strategic Cases

### Test Case 9 - Alternating Pattern
```
Input: [1,10,1,10]
Expected Output: 11
Explanation: Alice needs strategic divisions to maximize her score with alternating values.
```

### Test Case 10 - Large Values
```
Input: [1000000,1,1000000]
Expected Output: 1000000
Explanation: Alice divides [1000000] vs [1,1000000], keeps the million-value stone.
```

### Test Case 11 - Strategic Sequence
```
Input: [5,3,1,4,2]
Expected Output: 9
Explanation: Complex strategic play required to find optimal divisions.
```

### Test Case 12 - All Ones
```
Input: [1,1,1,1,1]
Expected Output: 2
Explanation: With all equal values, Alice can get 2 points through optimal play.
```

## Performance and Boundary Cases

### Test Case 13 - Maximum Single Value
```
Input: [1000000]
Expected Output: 0
Explanation: Single stone, no moves possible.
```

### Test Case 14 - Binary Pattern
```
Input: [1,2,1,2,1,2,1,2]
Expected Output: 8
Explanation: Alternating 1s and 2s, Alice can optimize divisions.
```

### Test Case 15 - Increasing Sequence
```
Input: [1,2,3,4,5]
Expected Output: 9
Explanation: Alice divides strategically to maximize total across all rounds.
```

### Test Case 16 - Decreasing Sequence
```
Input: [5,4,3,2,1]
Expected Output: 9
Explanation: Mirror of increasing sequence, same optimal score.
```

### Test Case 17 - Large Array (Performance Test)
```
Input: Array of 100 elements, all value 1000
Expected Output: Calculated optimal value
Explanation: Tests algorithm performance on larger inputs within constraints.
```

## Special Strategic Cases

### Test Case 18 - Mixed Large and Small
```
Input: [1000000,1,2,1000000]
Expected Output: 1000003
Explanation: Strategic handling of very different stone values.
```

### Test Case 19 - Pyramid Pattern
```
Input: [1,2,3,4,3,2,1]
Expected Output: Calculated optimal value
Explanation: Symmetric increasing then decreasing pattern.
```

### Test Case 20 - Equal Triplets
```
Input: [3,3,3,6,6,6]
Expected Output: 12
Explanation: Two groups of equal values requiring strategic divisions.
```

## Validation Test Cases

### Test Case 21 - Invalid Input (Empty Array)
```
Input: []
Expected Output: Error - "Input must be a non-empty array"
```

### Test Case 22 - Invalid Input (Zero Value)
```
Input: [0,5,3]
Expected Output: Error - "All values must be integers between 1 and 1,000,000"
```

### Test Case 23 - Invalid Input (Too Large)
```
Input: [1000001,500]
Expected Output: Error - "All values must be integers between 1 and 1,000,000"
```

### Test Case 24 - Invalid Input (Array Too Large)
```
Input: Array with 501 elements
Expected Output: Error - "Array size must not exceed 500 elements"
```

### Test Case 25 - Minimal Valid Case
```
Input: [1,1]
Expected Output: 1
Explanation: Two minimum-value stones, Alice gets 1 point.
```