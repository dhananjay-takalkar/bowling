/**
 * Bowling Score Calculator
 * 
 * Calculates the total score for a bowling game based on standard bowling rules.
 * Supports strikes, spares, and proper 10th frame bonus handling.
 * 
 * @param {Array<Array<number>>} frames - Array of 10 frames, each containing 1-3 rolls
 * @returns {number} Total score (0-300)
 * @throws {Error} If input is invalid according to bowling rules
 */
function calculateScore(frames) {
    validateFrames(frames);

    let totalScore = 0;

    for (let frameIndex = 0; frameIndex < 10; frameIndex++) {
        const frame = frames[frameIndex];
        const isLastFrame = frameIndex === 9;


        if (isStrike(frame, isLastFrame)) {
            if (isLastFrame) {
                totalScore += 10 + frame[1] + frame[2];
            } else {
                totalScore += 10 + getNextTwoRolls(frames, frameIndex);
            }
        } else if (isSpare(frame)) {
            if (isLastFrame) {
                console.log(totalScore, frame[2], "testing");
                totalScore += 10 + frame[2];
            } else {
                totalScore += 10 + getNextOneRoll(frames, frameIndex);
            }
        } else {
            totalScore += frame[0] + frame[1];
        }
    }

    return totalScore;
}

/**
 * Gets the next two rolls after a strike
 * @param {Array<Array<number>>} frames - Array of frames
 * @param {number} frameIndex - Index of the current frame
 * @returns {number} Sum of the next two rolls
 */
function getNextTwoRolls(frames, frameIndex) {
    let rolls = [];

    for (let i = frameIndex + 1; i < frames.length && rolls.length < 2; i++) {
        const frame = frames[i];
        const isLastFrame = i === 9;

        if (isStrike(frame)) {
            if (isLastFrame) {
                rolls.push(frame[1]);
                if (rolls.length < 2) {
                    rolls.push(frame[2]);
                }
            } else {
                rolls.push(10);
            }
        } else {
            rolls.push(frame[0]);
            if (rolls.length < 2) {
                rolls.push(frame[1]);
            }
        }
    }

    return rolls.reduce((sum, roll) => sum + roll, 0);
}

/**
 * Gets the next one roll after a spare
 * @param {Array<Array<number>>} frames - Array of frames
 * @param {number} frameIndex - Index of the current frame
 * @returns {number} The next roll
 */
function getNextOneRoll(frames, frameIndex) {
    const nextFrame = frames[frameIndex + 1];
    if (isStrike(nextFrame)) {
        return 10;
    } else {
        return nextFrame[0];
    }
}

/**
 * Checks if a frame is a strike (first roll is 10)
 * @param {Array<number>} frame - Frame to check
 * @returns {boolean} True if frame is a strike
 */
function isStrike(frame, isLastFrame = false) {
    return isLastFrame ? frame.length === 3 && frame[0] === 10 : frame.length === 1 && frame[0] === 10;
}

/**
 * Checks if a frame is a spare (two rolls sum to 10, but not a strike)
 * @param {Array<number>} frame - Frame to check
 * @returns {boolean} True if frame is a spare
 */
function isSpare(frame) {
    return frame.length > 1 && frame[0] + frame[1] === 10;
}

/**
 * Flattens all frames into a single array of rolls
 * @param {Array<Array<number>>} frames - Array of frames
 * @returns {Array<number>} Flattened array of all rolls
 */
function flattenRolls(frames) {
    return frames.flat();
}

/**
 * Sums the next N rolls starting from the given index
 * @param {Array<number>} rolls - Array of all rolls
 * @param {number} startIndex - Starting index
 * @param {number} count - Number of rolls to sum
 * @returns {number} Sum of the next N rolls
 */
function sumNextRolls(rolls, startIndex, count) {
    let sum = 0;
    for (let i = 0; i < count && startIndex + i < rolls.length; i++) {
        sum += rolls[startIndex + i];
    }
    return sum;
}

/**
 * Validates the bowling frames according to bowling rules
 * @param {Array<Array<number>>} frames - Array of frames to validate
 * @throws {Error} If frames are invalid
 */
function validateFrames(frames) {
    if (!Array.isArray(frames) || frames.length !== 10) {
        throw new Error('Game must have exactly 10 frames');
    }

    for (let i = 0; i < frames.length; i++) {
        const frame = frames[i];
        const isLastFrame = i === 9;

        if (!Array.isArray(frame)) {
            throw new Error(`Frame ${i + 1} must be an array`);
        }

        for (let j = 0; j < frame.length; j++) {
            const roll = frame[j];

            if (!Number.isInteger(roll)) {
                throw new Error(`Frame ${i + 1}, roll ${j + 1} must be an integer`);
            }

            if (roll < 0 || roll > 10) {
                throw new Error(`Frame ${i + 1}, roll ${j + 1} must be between 0 and 10 (got ${roll})`);
            }
        }

        if (!isLastFrame) {
            if (frame.length === 1) {
                if (frame[0] !== 10) {
                    throw new Error(`Frame ${i + 1} has only one roll but it's not a strike (${frame[0]})`);
                }
            } else if (frame.length === 2) {
                if (frame[0] + frame[1] > 10) {
                    throw new Error(`Frame ${i + 1} sum exceeds 10 (${frame[0]} + ${frame[1]} = ${frame[0] + frame[1]})`);
                }
            } else {
                throw new Error(`Frame ${i + 1} must have 1 or 2 rolls (got ${frame.length})`);
            }
        } else {
            if (frame.length === 2) {
                if (frame[0] + frame[1] > 10) {
                    throw new Error(`Frame 10 sum exceeds 10 (${frame[0]} + ${frame[1]} = ${frame[0] + frame[1]})`);
                }
            } else if (frame.length === 3) {
                if (frame[0] === 10) {
                    if (frame[1] !== 10 && frame[1] + frame[2] > 10) {
                        throw new Error(`Frame 10 bonus rolls sum exceeds 10 (${frame[1]} + ${frame[2]} = ${frame[1] + frame[2]})`);
                    }
                } else if (frame[0] + frame[1] === 10) {
                    if (frame[2] < 0 || frame[2] > 10) {
                        throw new Error(`Frame 10 bonus roll must be between 0 and 10 (got ${frame[2]})`);
                    }
                } else {
                    throw new Error(`Frame 10 has 3 rolls but is not a strike or spare`);
                }
            } else {
                throw new Error(`Frame 10 must have 2 or 3 rolls (got ${frame.length})`);
            }
        }
    }
}

module.exports = {
    calculateScore,
    isStrike,
    isSpare,
    flattenRolls,
    sumNextRolls,
    validateFrames,
    getNextTwoRolls,
    getNextOneRoll
};
