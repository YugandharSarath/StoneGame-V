
---

## Stone Game V

### Requirements

* Alice must split the current row into **two non-empty parts** every turn.
* Bob discards the part with the **larger sum**.
* If both parts have **equal sum**, Alice decides which one to keep.
* Alice’s score increases by the sum of the **kept part**.
* The game continues until only **one stone is left**.
* Alice plays optimally to get the **maximum possible total score**.

### Edge Cases & Constraints

* **1 stone** → No moves possible → Alice’s score = 0.
* **2 stones** → Alice divides into 2 single stones, keeps the smaller one.
* **All stones equal** → Alice can freely choose the side to maximize future score.
* **Large values** → Need to handle big sums safely.
* **Strategic plays** → Sometimes keeping a smaller sum early can lead to a bigger total later.
* **Constraints** →

  * `1 <= stoneValue.length <= 500`
  * `1 <= stoneValue[i] <= 10^6`

### data-testid Attributes

* `stone-input` → Input for array of stone values.
* `calculate-button` → Button to calculate maximum score.
* `reset-button` → Button to reset input.
* `result-display` → Shows Alice’s maximum possible score.
* `error-message` → Displays validation errors.
* `game-steps` → Shows step-by-step optimal game process.

---

