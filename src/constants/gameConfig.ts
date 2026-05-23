export const GAME_CONFIG = {
  roundsPerSession:      5,      // cards shown per game round
  correctFeedbackMs:     600,    // how long to show "correct" animation
  wrongFeedbackMs:       400,
  audioPauseBetweenMs:   200,    // gap between repeated word plays
  maxRepeats:            3,      // auto-repeat word pronunciation N times
  starThresholds: {
    three: 0.9,   // 90%+ correct = 3 stars
    two:   0.6,
    one:   0,
  },
};
