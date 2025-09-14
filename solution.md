# Stone Game V - Complete Solution

## Solution Approach

This problem is solved using **Interval Dynamic Programming**. The key insight is that Alice controls the divisions and wants to maximize her total score across all rounds, while Bob always throws away the larger sum.

### Core Concept
- `dp[i][j]` = Maximum score Alice can obtain from stones in range `[i, j]`
- For each range, Alice tries all possible divisions and chooses the one that maximizes her total score
- When sums are equal, Alice has the choice and picks the better long-term option

## Step-by-Step Solution

### Algorithm Explanation

1. **State Definition**: `dp[i][j]` represents the maximum score Alice can get from stones `[i...j]`

2. **Base Case**: `dp[i][i] = 0` (single stone, no divisions possible)

3. **Recurrence Relation**: For each division point `k` in `[i, j-1]`:
   ```
   leftSum = sum(stones[i...k])
   rightSum = sum(stones[k+1...j])
   
   if leftSum < rightSum:
       score = leftSum + dp[i][k]    // Alice keeps left part
   elif leftSum > rightSum:
       score = rightSum + dp[k+1][j] // Alice keeps right part  
   else: // leftSum == rightSum
       score = leftSum + max(dp[i][k], dp[k+1][j]) // Alice chooses better
   
   dp[i][j] = max over all k of score
   ```

4. **Prefix Sums**: Precompute for O(1) range sum queries

### JavaScript Implementation

```javascript
function stoneGameV(stoneValue) {
    const n = stoneValue.length;
    if (n <= 1) return 0;
    
    // Precompute prefix sums for quick range sum calculation
    const prefixSum = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefixSum[i + 1] = prefixSum[i] + stoneValue[i];