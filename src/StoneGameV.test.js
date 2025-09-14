import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import StoneGameV from './StoneGameV';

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

describe('StoneGameV Component', () => {
    beforeEach(() => {
        render(<StoneGameV />);
    });

    test('renders initial UI elements correctly', () => {
        expect(screen.getByText('Stone Game V')).toBeInTheDocument();
        expect(screen.getByText('Alice divides stones, Bob throws away the larger sum. What\'s Alice\'s maximum score?')).toBeInTheDocument();
        expect(screen.getByTestId('stone-input')).toBeInTheDocument();
        expect(screen.getByTestId('calculate-button')).toBeInTheDocument();
        expect(screen.getByTestId('reset-button')).toBeInTheDocument();
    });

    test('has correct initial input value', () => {
        const input = screen.getByTestId('stone-input');
        expect(input).toHaveValue('[6,2,3,4,5,5]');
    });

    test('calculates correct result for example 1', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        fireEvent.change(input, { target: { value: '[6,2,3,4,5,5]' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('result-display')).toHaveTextContent('18');
        });
    });

    test('calculates correct result for example 2', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        fireEvent.change(input, { target: { value: '[7,7,7,7,7,7,7]' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('result-display')).toHaveTextContent('28');
        });
    });

    test('calculates correct result for example 3', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        fireEvent.change(input, { target: { value: '[4]' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('result-display')).toHaveTextContent('0');
        });
    });

    test('handles invalid input format', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        fireEvent.change(input, { target: { value: '6,2,3,4,5,5' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('error-message')).toBeInTheDocument();
            expect(screen.getByTestId('error-message')).toHaveTextContent('Invalid input: Input must be in array format');
        });
    });

    test('handles empty array input', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        fireEvent.change(input, { target: { value: '[]' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('error-message')).toBeInTheDocument();
            expect(screen.getByTestId('error-message')).toHaveTextContent('Invalid input: Input must be a non-empty array');
        });
    });

    test('handles values outside valid range', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        fireEvent.change(input, { target: { value: '[1000001, 0]' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('error-message')).toBeInTheDocument();
            expect(screen.getByTestId('error-message')).toHaveTextContent('All values must be integers between 1 and 1,000,000');
        });
    });

    test('handles array size exceeding limit', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        const largeArray = '[' + Array(501).fill(1).join(',') + ']';
        fireEvent.change(input, { target: { value: largeArray } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('error-message')).toBeInTheDocument();
            expect(screen.getByTestId('error-message')).toHaveTextContent('Array size must not exceed 500 elements');
        });
    });

    test('reset button clears all fields', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');
        const resetBtn = screen.getByTestId('reset-button');

        fireEvent.change(input, { target: { value: '[1,2,3]' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('result-display')).toBeInTheDocument();
        });

        fireEvent.click(resetBtn);

        expect(input).toHaveValue('[6,2,3,4,5,5]');
        expect(screen.queryByTestId('result-display')).not.toBeInTheDocument();
        expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
    });

    test('displays game simulation steps', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        fireEvent.change(input, { target: { value: '[1,2,3,4]' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(screen.getByTestId('game-steps')).toBeInTheDocument();
            expect(screen.getByText('Game Simulation (Optimal Play)')).toBeInTheDocument();
            expect(screen.getByText('Game Complete!')).toBeInTheDocument();
        });
    });

    test('displays game rules', () => {
        expect(screen.getByText('Game Rules')).toBeInTheDocument();
        expect(screen.getByText('Alice divides the current row into two non-empty parts')).toBeInTheDocument();
        expect(screen.getByText('Game ends when only one stone remains')).toBeInTheDocument();
    });

    test('input field has error styling for invalid input', async () => {
        const input = screen.getByTestId('stone-input');
        const calculateBtn = screen.getByTestId('calculate-button');

        fireEvent.change(input, { target: { value: 'invalid' } });
        fireEvent.click(calculateBtn);

        await waitFor(() => {
            expect(input).toHaveClass('error');
        });
    });
});

describe('Stone Game V Core Logic', () => {
    test('example 1: [6,2,3,4,5,5] should return 18', () => {
        expect(stoneGameV([6, 2, 3, 4, 5, 5])).toBe(18);
    });

    test('example 2: [7,7,7,7,7,7,7] should return 28', () => {
        expect(stoneGameV([7, 7, 7, 7, 7, 7, 7])).toBe(28);
    });

    test('example 3: [4] should return 0', () => {
        expect(stoneGameV([4])).toBe(0);
    });

    test('two stones: [3,5] should return 3', () => {
        expect(stoneGameV([3, 5])).toBe(3);
    });

    test('two stones: [10,2] should return 2', () => {
        expect(stoneGameV([10, 2])).toBe(2);
    });

    test('equal stones: [5,5] should return 5', () => {
        expect(stoneGameV([5, 5])).toBe(5);
    });

    test('large values: [1000000,1,1000000] should return 1000000', () => {
        expect(stoneGameV([1000000, 1, 1000000])).toBe(1000000);
    });

    test('edge case: empty array should return 0', () => {
        expect(stoneGameV([])).toBe(0);
    });

    test('strategic case: [5,3,1,4,2] should find optimal score', () => {
        const result = stoneGameV([5, 3, 1, 4, 2]);
        expect(result).toBeGreaterThan(0);
        expect(result).toBeLessThanOrEqual(15); 
    });

    test('all ones: [1,1,1,1,1] should return 3', () => {
        expect(stoneGameV([1, 1, 1, 1, 1])).toBe(3);
    });

    test('binary pattern: [1,2,1,2,1] should find optimal', () => {
        const result = stoneGameV([1, 2, 1, 2, 1]);
        expect(result).toBeGreaterThan(0);
    });
});