const { calculateScore, isStrike, isSpare, validateFrames } = require('./bowling');

describe('Bowling Score Calculator', () => {
    describe('calculateScore', () => {
        test('should calculate score for example game from prompt', () => {
            const frames = [
                [5, 3], [10], [4, 6], [7, 2], [3, 5], [8, 1], [2, 7], [6, 3], [9, 0], [1, 8]
            ];
            expect(calculateScore(frames)).toBe(107);
        });

        test('should calculate perfect game score (300)', () => {
            const frames = [
                [10], [10], [10], [10], [10], [10], [10], [10], [10], [10, 10, 10]
            ];
            expect(calculateScore(frames)).toBe(300);
        });

        test('should calculate all spares game score (150)', () => {
            const frames = [
                [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5, 5]
            ];
            expect(calculateScore(frames)).toBe(150);
        });

        test('should calculate all open frames game', () => {
            const frames = [
                [3, 4], [2, 5], [1, 6], [4, 3], [2, 7], [5, 2], [3, 4], [1, 8], [6, 1], [2, 5]
            ];
            expect(calculateScore(frames)).toBe(74);
        });


        test('should handle gutter game (all zeros)', () => {
            const frames = [
                [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]
            ];
            expect(calculateScore(frames)).toBe(0);
        });

        test('should handle 10th frame strike with two bonus rolls', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [10, 5, 3]
            ];
            expect(calculateScore(frames)).toBe(36);
        });

        test('should handle 10th frame spare with one bonus roll', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [5, 5, 7]
            ];
            expect(calculateScore(frames)).toBe(35);
        });

        test('should handle 10th frame open frame', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [3, 4]
            ];
            expect(calculateScore(frames)).toBe(25);
        });

        test('should handle consecutive strikes correctly', () => {
            const frames = [
                [10], [10], [5, 3], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]
            ];
            expect(calculateScore(frames)).toBe(65);
        });

        test('should handle strike followed by spare correctly', () => {
            const frames = [
                [10], [5, 5], [3, 4], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]
            ];
            expect(calculateScore(frames)).toBe(54);
        });
    });

    describe('Input validation', () => {
        test('should throw error for wrong number of frames', () => {
            const frames = [];
            expect(() => calculateScore(frames)).toThrow('Game must have exactly 10 frames');
        });

        test('should throw error for non-array frames', () => {
            const frames = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
            expect(() => calculateScore(frames)).toThrow('Frame 1 must be an array');
        });

        test('should throw error for pin count out of range (negative)', () => {
            const frames = [
                [-1, 5], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 1, roll 1 must be between 0 and 10 (got -1)');
        });

        test('should throw error for pin count out of range (over 10)', () => {
            const frames = [
                [11, 0], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 1, roll 1 must be between 0 and 10 (got 11)');
        });

        test('should throw error for non-integer rolls', () => {
            const frames = [
                [5.5, 3], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 1, roll 1 must be an integer');
        });

        test('should throw error for frame with more rolls than allowed', () => {
            const frames = [
                [1, 2, 3], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 1 must have 1 or 2 rolls (got 3)');
        });

        test('should throw error for frame sum > 10 without strike', () => {
            const frames = [
                [6, 5], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 1 sum exceeds 10 (6 + 5 = 11)');
        });

        test('should throw error for single roll that is not a strike', () => {
            const frames = [
                [5], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 1 has only one roll but it\'s not a strike (5)');
        });

        test('should throw error for 10th frame bonus without strike/spare', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [3, 4, 5]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 10 has 3 rolls but is not a strike or spare');
        });

        test('should throw error for 10th frame with wrong number of rolls', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [5]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 10 must have 2 or 3 rolls (got 1)');
        });

        test('should throw error for 10th frame strike with invalid bonus rolls', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [10, 5, 6]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 10 bonus rolls sum exceeds 10 (5 + 6 = 11)');
        });

        test('should throw error for 10th frame spare with invalid bonus roll', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [5, 5, 11]
            ];
            expect(() => calculateScore(frames)).toThrow('Frame 10, roll 3 must be between 0 and 10 (got 11)');
        });
    });

    describe('Helper functions', () => {
        describe('isStrike', () => {
            test('should return true for strike frame', () => {
                expect(isStrike([10])).toBe(true);
            });

            test('should return false for non-strike frames', () => {
                expect(isStrike([5, 5])).toBe(false);
                expect(isStrike([3, 4])).toBe(false);
                expect(isStrike([10, 5])).toBe(false);
            });
        });

        describe('isSpare', () => {
            test('should return true for spare frame', () => {
                expect(isSpare([5, 5])).toBe(true);
                expect(isSpare([0, 10])).toBe(true);
                expect(isSpare([7, 3])).toBe(true);
            });

            test('should return false for non-spare frames', () => {
                expect(isSpare([10])).toBe(false);
                expect(isSpare([3, 4])).toBe(false);
                expect(isSpare([5, 3])).toBe(false);
            });
        });
    });

    describe('Edge cases', () => {
        test('should handle all strikes except 10th frame', () => {
            const frames = [
                [10], [10], [10], [10], [10], [10], [10], [10], [10], [5, 3]
            ];
            expect(calculateScore(frames)).toBe(261);
        });

        test('should handle 10th frame strike with two strikes as bonus', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [10, 10, 10]
            ];
            expect(calculateScore(frames)).toBe(48);
        });

        test('should handle 10th frame spare with strike as bonus', () => {
            const frames = [
                [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [5, 5, 10]
            ];
            expect(calculateScore(frames)).toBe(38);
        });
    });
});
