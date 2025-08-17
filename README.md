# Bowling Score Calculator

A clean, production-quality JavaScript implementation of a bowling score calculator with comprehensive input validation and extensive test coverage.

## Features

- **Complete bowling rules implementation**: Supports strikes, spares, and proper 10th frame bonus handling
- **Comprehensive input validation**: Validates all bowling rules and throws descriptive error messages
- **O(n) time complexity**: Efficient single-pass algorithm through all rolls
- **Modular design**: Clean, readable code with helper functions for maintainability
- **Extensive test coverage**: 30+ test cases covering all scenarios and edge cases

## Installation

```bash
npm install
```

## Usage

```javascript
const { calculateScore } = require("./bowling");

// Example: Perfect game
const perfectGame = [
  [10],
  [10],
  [10],
  [10],
  [10],
  [10],
  [10],
  [10],
  [10],
  [10, 10, 10],
];
console.log(calculateScore(perfectGame)); // 300

// Example: Mixed game
const mixedGame = [
  [10],
  [7, 3],
  [9, 0],
  [10],
  [0, 8],
  [8, 2],
  [0, 6],
  [10],
  [10],
  [10, 8, 1],
];
console.log(calculateScore(mixedGame)); // 167
```

## Input Format

- `frames` is an array of exactly 10 frames
- Each frame is an array of 1-3 integers (pins knocked down per roll)
- Valid score range: 0-300

### Frame Types

1. **Open frame**: `[roll1, roll2]` where `roll1 + roll2 < 10`
2. **Spare**: `[roll1, roll2]` where `roll1 + roll2 = 10`
3. **Strike**: `[10]` (single roll)
4. **10th frame special cases**:
   - Open: `[roll1, roll2]`
   - Spare: `[roll1, roll2, bonus]`
   - Strike: `[10, bonus1, bonus2]`

## Scoring Rules

- **Open frame**: Sum of the two rolls
- **Spare**: 10 + pins from the next one roll
- **Strike**: 10 + pins from the next two rolls
- **10th frame**:
  - Strike → two bonus rolls (frame length 3)
  - Spare → one bonus roll (frame length 3)
  - Otherwise → exactly two rolls

## Validation

The calculator validates:

- Exactly 10 frames
- All rolls are integers 0-10
- Frames 1-9: either `[10]` or 2 rolls with sum ≤ 10
- Frame 10: proper structure based on strike/spare/open
- Descriptive error messages for all validation failures

## Testing

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run tests with coverage:

```bash
npm run test:coverage
```

## Test Coverage

The test suite includes:

1. **Basic scoring scenarios**:

   - Example game from prompt
   - Perfect game (300)
   - All spares game (150)
   - All open frames
   - Mixed game with strikes and spares

2. **Edge cases**:

   - Gutter game (all zeros)
   - 10th frame variations
   - Consecutive strikes
   - Strike followed by spare

3. **Input validation**:

   - Wrong number of frames
   - Invalid pin counts
   - Non-integer rolls
   - Invalid frame structures
   - 10th frame rule violations

4. **Helper function tests**:
   - `isStrike()` function
   - `isSpare()` function

## API Reference

### `calculateScore(frames)`

Calculates the total score for a bowling game.

**Parameters:**

- `frames` (Array<Array<number>>): Array of 10 frames, each containing 1-3 rolls

**Returns:**

- `number`: Total score (0-300)

**Throws:**

- `Error`: If input is invalid according to bowling rules

### Helper Functions

- `isStrike(frame)`: Returns true if frame is a strike
- `isSpare(frame)`: Returns true if frame is a spare
- `flattenRolls(frames)`: Flattens all frames into a single array of rolls
- `sumNextRolls(rolls, startIndex, count)`: Sums the next N rolls
- `validateFrames(frames)`: Validates bowling frames according to rules

## Performance

- **Time Complexity**: O(n) where n is the total number of rolls
- **Space Complexity**: O(n) for flattening rolls array
- **Algorithm**: Single-pass through all rolls with proper indexing

## License

MIT
# bowling
# bowling
