const { calculateScore, flattenRolls, isStrike, isSpare, getNextTwoRolls } = require('./bowling');

// Test perfect game
const perfectGame = [
    [10], [10], [10], [10], [10], [10], [10], [10], [10], [10, 10, 10]
];

console.log('Perfect game frames:', perfectGame);
console.log('10th frame:', perfectGame[9]);
console.log('Is 10th frame a strike?', isStrike(perfectGame[9]));
console.log('Is 10th frame a spare?', isSpare(perfectGame[9]));

// Trace through the scoring
let totalScore = 0;
for (let i = 0; i < 10; i++) {
    const frame = perfectGame[i];
    const isLastFrame = i === 9;

    if (isStrike(frame)) {
        if (isLastFrame) {
            const frameScore = 10 + frame[1] + frame[2];
            console.log(`Frame ${i + 1}: Strike (10th frame) = 10 + ${frame[1]} + ${frame[2]} = ${frameScore}`);
            totalScore += frameScore;
        } else {
            const bonus = getNextTwoRolls(perfectGame, i);
            const frameScore = 10 + bonus;
            console.log(`Frame ${i + 1}: Strike = 10 + ${bonus} = ${frameScore}`);
            totalScore += frameScore;
        }
    }
}

console.log('Manual calculation total:', totalScore);
console.log('Algorithm score:', calculateScore(perfectGame));

// Test all spares
const allSpares = [
    [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5], [5, 5, 5]
];

console.log('\nAll spares frames:', allSpares);
console.log('10th frame:', allSpares[9]);
console.log('Is 10th frame a strike?', isStrike(allSpares[9]));
console.log('Is 10th frame a spare?', isSpare(allSpares[9]));
console.log('Flattened rolls:', flattenRolls(allSpares));
console.log('Score:', calculateScore(allSpares));
