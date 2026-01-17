module.exports = {
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^~/(.*)$': '<rootDir>/$1',
    '^vue$': 'vue/dist/vue.common.js',
  },
  moduleFileExtensions: ['js', 'vue', 'json'],
  transform: {
    '^.+\\.js$': 'babel-jest',
    '^.+\\.vue$': 'vue-jest',
  },
  testMatch: [
    '**/tests/unit/**/*.spec.(js|jsx|ts|tsx)',
    '**/tests/component/**/*.spec.(js|jsx|ts|tsx)',
  ],
  collectCoverageFrom: [
    'components/**/*.{js,vue}',
    'pages/**/*.{js,vue}',
    'plugins/**/*.{js,vue}',
    'mixins/**/*.{js,vue}',
    '!**/node_modules/**',
    '!**/.nuxt/**',
  ],
  testEnvironment: 'jsdom',
  setupFiles: ['<rootDir>/tests/setup.js'],
  coverageThreshold: {
    global: {
      branches: 75,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  verbose: true,
}
