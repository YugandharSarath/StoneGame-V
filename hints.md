# Stone Game V - Hints and Approach

## Thought Process

This is an **interval dynamic programming** problem combined with **game theory**. The key insight is that Alice wants to maximize her total score across all rounds, which requires considering optimal future moves when making current decisions.

## Recommended Approach: Interval Dynamic Programming

### Core Insight
- Alice controls the divisions, so she can choose the division strategy that maximizes her total score
- For any subarray, Alice needs to find the division that gives her the maximum possible score from that subarray
- This creates optimal substructure: the optimal solution for a range depends on optimal solutions for smaller ranges

### State Definition
- `dp[i][j]` = Maximum score Alice can obtain from stones in range `[i, j]`
- Base case: `dp[i][i] = 0` (single stone, no divisions possible)

### Recurrence Relation
For each possible division point `k` in range `[i, j-1]`:
1. Calculate `leftSum = sum(stones[i...k])` and `rightSum = sum(stones[k+1...j])`
2. Determine which part Alice keeps:
   - If `leftSum < rightSum`: Alice keeps left, gets `leftSum + dp[i][k]`
   - If `leftSum > rightSum`: Alice keeps right, gets `rightSum + dp[k+1][j]`  
   - If `leftSum == rightSum`: Alice chooses better option, gets `leftSum + max(dp[i][k], dp[k+1][j])`
3. Take maximum over all possible divisions: `dp[i][j] = max over all k`

## Alternative Approaches

### 1. Recursive with Memoization
- Top-down approach using the same recurrence relation
- Memoize results to avoid recomputation
- Time complexity: O(n³), Space complexity: O(n²)

### 2. Brute Force Game Simulation  
- Simulate all possible game sequences
- Exponential time complexity, not practical for larger inputs
- Useful for verification of small test cases

## Algorithm Steps

1. **Precompute Prefix Sums**: For O(1) range sum queries
2. **Initialize DP Table**: `dp[i][j] = -1` for memoization
3. **Fill DP Table**: Use interval DP approach, increasing interval lengths
4. **Try All Divisions**: For each range, try all possible division points
5. **Apply Game Rules**: Determine which part Alice keeps based on sums
6. **Return Result**: `dp[0][n-1]` gives maximum score for entire array

## Pseudocode

```python
function stoneGameV(stones):
    n = length of stones
    if n <= 1: return 0
    
    # Precompute prefix sums
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + stones[i]
    
    # DP table with memoization
    dp = [[-1] * n for _ in range(n)]
    
    function getRangeSum(left, right):
        return prefix[right + 1] - prefix[left]
    
    function solve(left, right):
        if left >= right: return 0
        if dp[left][right] != -1: return dp[left][right]
        
        maxScore = 0
        for k in range(left, right):
            leftSum = getRangeSum(left, k)
            rightSum = getRangeSum(k + 1, right)
            
            if leftSum < rightSum:
                score = leftSum + solve(left, k)
            elif leftSum > rightSum:
                score = rightSum + solve(k + 1, right)
            else:  # leftSum == rightSum
                score = leftSum + max(solve(left, k), solve(k + 1, right))
            
            maxScore = max(maxScore, score)
        
        dp[left][right] = maxScore
        return maxScore
    
    return solve(0, n - 1)
```

## Complexity Analysis

- **Time Complexity**: O(n³)
  - O(n²) states in the DP table
  - O(n) transitions for each state (trying all division points)
- **Space Complexity**: O(n²) for the DP table + O(n) for prefix sums

## Key Insights

1. **Optimal Substructure**: The optimal strategy for any range depends on optimal strategies for smaller ranges
2. **Alice's Control**: Since Alice chooses the divisions, she can optimize her strategy
3. **Bob's Strategy**: Bob always throws away the larger sum (or lets Alice choose if equal)
4. **Greedy Won't Work**: Taking the maximum immediate score isn't always optimal long-term
5. **Prefix Sums**: Essential for efficient range sum calculations

## Common Pitfalls

1. **Forgetting Base Cases**: Single stone arrays return 0
2. **Range Sum Errors**: Off-by-one errors in prefix sum calculations
3. **Equal Sum Handling**: When sums are equal, Alice should choose the better long-term option
4. **Boundary Conditions**: Ensuring division points create non-empty subarrays
5. **Integer Overflow**: With large stone values, sums might overflow

## Optimization Opportunities

1. **Space Optimization**: Since we only need results from smaller intervals, we can optimize space usage
2. **Pruning**: Early termination when certain conditions are met
3. **Iterative DP**: Bottom-up approach might have better cache locality than recursive memoization