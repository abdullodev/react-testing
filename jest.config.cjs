const { defaults: tsjPreset } = require("ts-jest/presets");

module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",

  // This adds @testing-library/jest-dom matchers globally
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],

  // Optional: Clean console output
  verbose: true,
};
