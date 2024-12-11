"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config = {
    coverageProvider: "v8",
    testMatch: [
        "**/__tests__/**/?(*.)+(spec|test).[jt]s?(x)",
    ],
    preset: 'ts-jest',
    collectCoverageFrom: [
        './src/service/**/*.ts',
        './src/rest/**/*.ts',
    ],
    coverageDirectory: '__tests__/coverage'
};
exports.default = config;
