import React, { useState } from 'react';

function stoneGameV(stoneValue) {
    const n = stoneValue.length;
    if (n <= 1) return 0;

    const prefixSum = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefixSum[i + 1] = prefixSum[i] + stoneValue[i];
    }

    const dp = Array(n).fill(null).map(() => Array(n).fill(-1));

    function getRangeSum(left, right) {
        return prefixSum[right + 1] - prefixSum[left];
    }

    function solve(left, right) {
        if (left >= right) return 0;
        if (dp[left][right] !== -1) return dp[left][right];

        let maxScore = 0;

        for (let k = left; k < right; k++) {
            const leftSum = getRangeSum(left, k);
            const rightSum = getRangeSum(k + 1, right);

            let currentScore = 0;

            if (leftSum < rightSum) {

                currentScore = leftSum + solve(left, k);
            } else if (leftSum > rightSum) {

                currentScore = rightSum + solve(k + 1, right);
            } else {

                currentScore = leftSum + Math.max(solve(left, k), solve(k + 1, right));
            }

            maxScore = Math.max(maxScore, currentScore);
        }

        dp[left][right] = maxScore;
        return maxScore;
    }

    return solve(0, n - 1);
}

function StoneGameV() {
    const [input, setInput] = useState('[6,2,3,4,5,5]');
    const [result, setResult] = useState('');
    const [gameSteps, setGameSteps] = useState([]);
    const [error, setError] = useState('');

    const parseInput = (str) => {
        try {
            const cleaned = str.trim();
            if (!cleaned.startsWith('[') || !cleaned.endsWith(']')) {
                throw new Error('Input must be in array format [1,2,3,...]');
            }
            const parsed = JSON.parse(cleaned);
            if (!Array.isArray(parsed) || parsed.length === 0) {
                throw new Error('Input must be a non-empty array');
            }
            if (parsed.some(val => !Number.isInteger(val) || val < 1 || val > 1000000)) {
                throw new Error('All values must be integers between 1 and 1,000,000');
            }
            return parsed;
        } catch (e) {
            throw new Error(`Invalid input: ${e.message}`);
        }
    };

    const simulateGame = (stones) => {
        const steps = [];
        let currentStones = [...stones];
        let aliceScore = 0;
        let round = 1;

        const getPrefixSum = (arr) => {
            const prefix = [0];
            for (let i = 0; i < arr.length; i++) {
                prefix.push(prefix[i] + arr[i]);
            }
            return prefix;
        };

        const getRangeSum = (prefix, left, right) => {
            return prefix[right + 1] - prefix[left];
        };

        const findOptimalDivision = (arr) => {
            if (arr.length <= 1) return null;

            const n = arr.length;
            const prefix = getPrefixSum(arr);
            const dp = Array(n).fill(null).map(() => Array(n).fill(-1));

            function solve(left, right) {
                if (left >= right) return { score: 0, division: null };
                if (dp[left][right] !== -1) return dp[left][right];

                let maxScore = 0;
                let bestDivision = null;

                for (let k = left; k < right; k++) {
                    const leftSum = getRangeSum(prefix, left, k);
                    const rightSum = getRangeSum(prefix, k + 1, right);

                    let currentScore = 0;
                    let keepLeft = false;

                    if (leftSum < rightSum) {
                        currentScore = leftSum + solve(left, k).score;
                        keepLeft = true;
                    } else if (leftSum > rightSum) {
                        currentScore = rightSum + solve(k + 1, right).score;
                        keepLeft = false;
                    } else {
                        const leftOption = leftSum + solve(left, k).score;
                        const rightOption = leftSum + solve(k + 1, right).score;
                        if (leftOption >= rightOption) {
                            currentScore = leftOption;
                            keepLeft = true;
                        } else {
                            currentScore = rightOption;
                            keepLeft = false;
                        }
                    }

                    if (currentScore > maxScore) {
                        maxScore = currentScore;
                        bestDivision = {
                            divisionIndex: k,
                            leftSum,
                            rightSum,
                            keepLeft,
                            scoreGained: keepLeft ? leftSum : rightSum
                        };
                    }
                }

                dp[left][right] = { score: maxScore, division: bestDivision };
                return dp[left][right];
            }

            return solve(0, n - 1).division;
        };

        while (currentStones.length > 1) {
            const division = findOptimalDivision(currentStones);
            if (!division) break;

            const { divisionIndex, leftSum, rightSum, keepLeft, scoreGained } = division;

            const leftPart = currentStones.slice(0, divisionIndex + 1);
            const rightPart = currentStones.slice(divisionIndex + 1);

            steps.push({
                round,
                stones: [...currentStones],
                leftPart,
                rightPart,
                leftSum,
                rightSum,
                thrownAway: keepLeft ? 'right' : 'left',
                kept: keepLeft ? 'left' : 'right',
                scoreGained,
                aliceScore: aliceScore + scoreGained
            });

            aliceScore += scoreGained;
            currentStones = keepLeft ? leftPart : rightPart;
            round++;
        }

        return { steps, finalScore: aliceScore };
    };

    const handleCalculate = () => {
        try {
            setError('');
            const stones = parseInput(input);

            if (stones.length > 500) {
                setError('Array size must not exceed 500 elements');
                return;
            }

            const maxScore = stoneGameV(stones);
            setResult(maxScore);

            const simulation = simulateGame(stones);
            setGameSteps(simulation.steps);
        } catch (err) {
            setError(err.message);
            setResult('');
            setGameSteps([]);
        }
    };

    const handleReset = () => {
        setInput('[6,2,3,4,5,5]');
        setResult('');
        setGameSteps([]);
        setError('');
    };

    return (
        <div className="stone-game-container">
            <div className="header">
                <h1>Stone Game V</h1>
                <p>Alice divides stones, Bob throws away the larger sum. What's Alice's maximum score?</p>
            </div>

            <div className="input-section">
                <label htmlFor="stone-input">Stone Values (JSON Array):</label>
                <input
                    id="stone-input"
                    data-testid="stone-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="[6,2,3,4,5,5]"
                    className={error ? 'error' : ''}
                />

                <div className="button-group">
                    <button 
                        data-testid="calculate-button"
                        onClick={handleCalculate}
                        className="calculate-btn"
                    >
                        Calculate Max Score
                    </button>
                    <button 
                        data-testid="reset-button"
                        onClick={handleReset}
                        className="reset-btn"
                    >
                        Reset
                    </button>
                </div>

                {error && (
                    <div data-testid="error-message" className="error-message">
                        {error}
                    </div>
                )}
            </div>

            {result !== '' && (
                <div className="result-section">
                    <h2>Maximum Score</h2>
                    <div data-testid="result-display" className="result-display">
                        <strong>{result}</strong>
                    </div>
                </div>
            )}

            {gameSteps.length > 0 && (
                <div className="simulation-section">
                    <h3>Game Simulation (Optimal Play)</h3>
                    <div data-testid="game-steps" className="game-steps">
                        {gameSteps.map((step, index) => (
                            <div key={index} className="step">
                                <div className="step-header">
                                    <span className="round">Round {step.round}</span>
                                    <span className="current-stones">
                                        Stones: [{step.stones.join(', ')}]
                                    </span>
                                </div>

                                <div className="step-content">
                                    <div className="division">
                                        <div className="division-parts">
                                            <div className={`part left ${step.kept === 'left' ? 'kept' : 'thrown'}`}>
                                                <div className="part-header">Left Part</div>
                                                <div className="part-values">[{step.leftPart.join(', ')}]</div>
                                                <div className="part-sum">Sum: {step.leftSum}</div>
                                            </div>

                                            <div className="vs">VS</div>

                                            <div className={`part right ${step.kept === 'right' ? 'kept' : 'thrown'}`}>
                                                <div className="part-header">Right Part</div>
                                                <div className="part-values">[{step.rightPart.join(', ')}]</div>
                                                <div className="part-sum">Sum: {step.rightSum}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="step-result">
                                        <div className="action">
                                            Bob throws away the <strong>{step.thrownAway}</strong> part 
                                            ({step.thrownAway === 'left' ? step.leftSum : step.rightSum})
                                        </div>
                                        <div className="score-update">
                                            Alice gains <strong>+{step.scoreGained}</strong> points
                                        </div>
                                        <div className="total-score">
                                            Total Score: <strong>{step.aliceScore}</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="final-result">
                        <h4>Game Complete!</h4>
                        <div className="final-score">
                            Alice's Final Score: <strong>{gameSteps[gameSteps.length - 1]?.aliceScore || result}</strong>
                        </div>
                    </div>
                </div>
            )}

            <div className="rules-section">
                <h3>Game Rules</h3>
                <ol>
                    <li>Alice divides the current row into two non-empty parts</li>
                    <li>Bob calculates the sum of each part</li>
                    <li>Bob throws away the part with the larger sum</li>
                    <li>If sums are equal, Alice chooses which part to keep</li>
                    <li>Alice's score increases by the sum of the kept part</li>
                    <li>Game continues with the remaining stones</li>
                    <li>Game ends when only one stone remains</li>
                </ol>
            </div>
        </div>
    );
}

export default StoneGameV;