# Comprehensive Test Plan for i-Hate-Regex Project

## Project Overview

**Project Name:** i-Hate-Regex  
**Type:** Nuxt.js Web Application  
**Purpose:** Interactive regex cheat sheet with visual explanations  
**Tech Stack:** Nuxt.js 2.14, Vue.js 2, Tailwind CSS, Axios, Jest, Vue Test Utils

## Table of Contents

1. [Testing Strategy](#testing-strategy)
2. [Unit Tests](#unit-tests)
3. [Component Tests](#component-tests)
4. [Integration Tests](#integration-tests)
5. [End-to-End (E2E) Tests](#end-to-end-e2e-tests)
6. [Visual Regression Tests](#visual-regression-tests)
7. [Performance Tests](#performance-tests)
8. [Accessibility Tests](#accessibility-tests)
9. [Security Tests](#security-tests)
10. [Test Execution Plan](#test-execution-plan)
11. [Test Coverage Goals](#test-coverage-goals)
12. [Testing Tools & Framework](#testing-tools--framework)

---

## Testing Strategy

### Test Pyramid

```
         /\
        /  \
       /E2E \       (5%)
      /------\
     /        \
    /Integration\     (15%)
   /            \
  /   Component  \   (50%)
 /                \
/     Unit Tests    \ (30%)
--------------------
```

### Testing Approach

1. **Unit Tests**: Test isolated functions, methods, and logic
2. **Component Tests**: Test Vue components in isolation
3. **Integration Tests**: Test interactions between components and modules
4. **E2E Tests**: Test complete user flows from start to finish
5. **Visual Regression**: Test for UI consistency across changes
6. **Performance Tests**: Test application performance under load
7. **Accessibility Tests**: Test for WCAG compliance

---

## Unit Tests

### 1. Data Model Tests

#### Test File: `tests/unit/data-model.test.js`

**Test Cases:**

1. **Data Structure Validation**
   - Verify regex data structure matches expected schema
   - Test that all required fields are present (id, title, tagline, description, regex, flag, matchText, cheatRegex, embedHeight, tags)
   - Test data types for each field

2. **Data Loading**
   - Test successful loading of data.json
   - Test handling of malformed JSON
   - Test handling of missing required fields
   - Test handling of invalid regex patterns in data

3. **Regex Validation**
   - Test that all regex patterns in data.json are valid
   - Test regex compilation with provided flags
   - Test regex execution against matchText samples

### 2. Utility Function Tests

#### Test File: `tests/unit/utils.test.js`

**Test Cases:**

1. **Search Functionality**
   - Test fuzzy search with exact match
   - Test fuzzy search with partial match
   - Test search with different thresholds
   - Test search across multiple fields (title, description, tags)
   - Test empty query handling
   - Test no results scenario

2. **Regex Validation Functions**
   - Test regex syntax validation
   - Test flag validation
   - Test regex escaping functions

3. **Markdown Rendering**
   - Test markdown to HTML conversion
   - Test markdown sanitization (XSS prevention)
   - Test code block rendering
   - Test link rendering

### 3. Mixin Tests

#### Test File: `tests/unit/mixins/pastePlainText.test.js`

**Test Cases:**

1. **Paste Handling**
   - Test plain text paste (no formatting)
   - Test stripping HTML from pasted content
   - Test stripping rich text formatting
   - Test handling of empty paste
   - Test handling of large text paste

---

## Component Tests

### 1. Page Components

#### Test File: `tests/component/pages/index.test.js`

**Test Cases:**

1. **Home Page (`pages/index.vue`)**
   - Test component renders correctly
   - Test Logo component is displayed
   - Test SearchBox component is present
   - Test initial state (empty query, no search results)
   - Test CommonResults component is shown when query is empty
   - Test SearchResult components are shown when query exists
   - Test NoResults component is shown when no matches found
   - Test search functionality with valid query
   - Test URL updates with search query parameter
   - Test route parameter handling on page load
   - Test SEO metadata (title, meta description)

2. **Playground Page (`pages/playground.vue`)**
   - Test component renders correctly
   - Test default regex pattern is displayed
   - Test default flags are applied
   - Test embed height slider functionality
   - Test regex pattern can be modified
   - Test flags can be changed
   - Test match text can be edited
   - Test SEO metadata

3. **Expression Detail Page (`pages/expr/_id.vue`)**
   - Test component renders with valid regex ID
   - Test 404 handling for invalid regex ID
   - Test regex data is correctly loaded
   - Test markdown content is rendered
   - Test CheatTable component is present
   - Test links to full cheatsheet work
   - Test async data loading (server-side vs client-side)
   - Test SEO metadata for individual regex pages
   - Test tag display

4. **Cheatsheet Page (`pages/cheatsheet/index.vue`)**
   - Test component renders correctly
   - Test all cheatsheet entries are displayed
   - Test search/filter functionality
   - Test navigation back to main site

### 2. Layout Components

#### Test File: `tests/component/layouts/base.test.js`

**Test Cases:**

1. **Footer Component (`components/layouts/base/footer.vue`)**
   - Test footer renders correctly
   - Test all links are present and functional
   - Test social media links
   - Test copyright information

2. **Navbar Component (`components/layouts/base/navbar.vue`)**
   - Test navigation renders correctly
   - Test mobile menu toggle
   - Test navigation links
   - Test logo in navbar
   - Test search functionality in navbar (if present)

3. **Post Layout Component (`components/layouts/base/post.vue`)**
   - Test layout structure
   - Test sidebar rendering
   - Test sponsor section
   - Test responsive behavior

4. **Expr Layout Component (`components/layouts/expr.vue`)**
   - Test layout structure
   - Test title display
   - Test tagline display
   - Test description display
   - Test CodeBox integration
   - Test MatchBox integration
   - Test RegvizEmbed integration
   - Test embed height adjustment
   - Test regex modification events
   - Test sponsor section

### 3. Post Components

#### Test File: `tests/component/post-components.test.js`

**Test Cases:**

1. **CodeBox Component (`components/post-components/CodeBox.vue`)**
   - Test regex display with syntax highlighting
   - Test regex is editable
   - Test flag selector functionality
   - Test copy regex to clipboard
   - Test regex error handling
   - Test regex colorize initialization
   - Test flag selection UI
   - Test flag changes emit events
   - Test regex changes emit events
   - Test paste event handling

2. **MatchBox Component (`components/post-components/MatchBox.vue`)**
   - Test sample text display
   - Test regex matching highlights
   - Test match count display
   - Test multiple matches handling
   - Test no matches handling
   - Test regex flags effect on matching

3. **MatchBoxBetter Component (`components/post-components/MatchBoxBetter.vue`)**
   - Test all MatchBox test cases
   - Test enhanced features
   - Test performance with large text

4. **CheatTable Component (`components/post-components/CheatTable.vue`)**
   - Test table rendering
   - Test regex explanations
   - Test multiple cheat entries
   - Test formatting of regex patterns

5. **RegvizEmbed Component (`components/post-components/RegvizEmbed.vue`)**
   - Test iframe rendering
   - Test regex visualization
   - Test height adjustment
   - Test loading state
   - Test error handling

6. **TransitionExpand Component (`components/post-components/TransitionExpand.vue`)**
   - Test expand/collapse animation
   - Test smooth transition
   - Test accessibility (keyboard navigation)

### 4. Utility Components

#### Test File: `tests/component/utils.test.js`

**Test Cases:**

1. **Logo Component (`components/utils/Logo.vue`)**
   - Test logo renders
   - Test alt text for accessibility
   - Test logo link to home

2. **SearchBox Component (`components/utils/SearchBox.vue`)**
   - Test input field renders
   - Test placeholder text
   - Test input binding
   - Test event emission on keyup
   - Test initial query population

3. **SearchResult Component (`components/utils/SearchResult.vue`)**
   - Test result card renders
   - Test title display
   - Test description display
   - Test link to expression page

4. **CommonResults Component (`components/utils/CommonResults.vue`)**
   - Test common regex patterns are displayed
   - Test all results are links

5. **NoResults Component (`components/utils/NoResults.vue`)**
   - Test no results message renders
   - Test helpful message is displayed

6. **SideBarSearch Component (`components/utils/SideBarSearch.vue`)**
   - Test sidebar renders
   - Test search input
   - Test mobile toggle

7. **SideBarToggleButton Component (`components/utils/SideBarToggleButton.vue`)**
   - Test button renders
   - Test click event
   - Test icon display

8. **CarbonAds Components (`components/utils/CarbonAds.vue`, `CarbonAds2.vue`)**
   - Test ad loading
   - Test ad display
   - Test fallback handling

### 5. Post-Components Utils

#### Test File: `tests/component/post-components/utils.test.js`

**Test Cases:**

1. **FlagSelector Component (`components/post-components/utils/FlagSelector.vue`)**
   - Test flag options render
   - Test flag selection
   - Test multiple flag selection
   - Test modal open/close
   - Test close event emission
   - Test selected event emission

---

## Integration Tests

### Test File: `tests/integration/app.test.js`

**Test Cases:**

1. **Search Flow Integration**
   - Test typing in search box updates results
   - Test clicking search result navigates to expression page
   - Test URL updates with search query
   - Test back button returns to search results

2. **Regex Expression Flow**
   - Test navigating from search to expression page
   - Test regex data loads correctly
   - Test markdown content renders
   - Test cheatsheet section loads

3. **Playground Integration**
   - Test regex changes update visualization
   - Test flag changes affect matching
   - Test sample text updates matching
   - Test copy functionality

4. **Navigation Integration**
   - Test all navigation links work
   - Test breadcrumbs work
   - Test mobile menu navigation

5. **Plugin Integration**
   - Test vue-fuse search integration
   - Test vue-awesome icons render
   - Test regex-colorize applies syntax highlighting
   - Test markdown-it renders markdown
   - Test toast notifications display

6. **Dark Mode Integration**
   - Test theme toggle
   - Test dark mode persists across pages
   - Test dark mode applies to all components

---

## End-to-End (E2E) Tests

### Test File: `tests/e2e/user-flows.spec.js`

**Test Cases:**

### Flow 1: New User Discovery

1. **Scenario: User visits homepage and searches for email regex**
   - Navigate to homepage
   - Verify page loads correctly
   - Type "email" in search box
   - Verify search results appear
   - Click on first result
   - Verify expression page loads with correct regex
   - Verify regex visualization displays
   - Verify match examples show correct matches
   - Verify description is displayed

2. **Scenario: User browses common regex patterns**
   - Navigate to homepage
   - Scroll to common results section
   - Click on a common pattern
   - Verify expression page loads
   - Navigate back
   - Click on another pattern
   - Verify smooth navigation

### Flow 2: Playground Usage

3. **Scenario: User creates and tests custom regex**
   - Navigate to playground page
   - Verify default regex is loaded
   - Clear default regex
   - Enter custom regex pattern
   - Modify flags
   - Add sample test text
   - Verify matches are highlighted
   - Adjust embed height
   - Copy regex to clipboard

### Flow 3: Cheatsheet Usage

4. **Scenario: User explores cheatsheet**
   - Navigate to cheatsheet page
   - Verify all cheat entries load
   - Scroll through cheatsheet
   - Search for specific cheat
   - Click on a cheat entry
   - Verify it links to detailed explanation

### Flow 4: Mobile Experience

5. **Scenario: User accesses site on mobile device**
   - Set viewport to mobile size
   - Navigate to homepage
   - Test responsive layout
   - Open mobile menu
   - Navigate through pages
   - Test touch interactions
   - Test search on mobile
   - Test regex visualization on mobile

### Flow 6: Accessibility

6. **Scenario: Keyboard-only navigation**
   - Use Tab to navigate through page
   - Test focus indicators
   - Test Enter key for form submission
   - Test keyboard shortcuts

7. **Scenario: Screen reader usage**
   - Verify semantic HTML structure
   - Test ARIA labels
   - Test alt text for images
   - Test form labels

### Flow 7: Error Handling

8. **Scenario: Invalid URL**
   - Navigate to non-existent expression ID
   - Verify 404 page displays
   - Test navigation back to home

9. **Scenario: Network error handling**
   - Simulate network failure
   - Test error message display
   - Test retry functionality

---

## Visual Regression Tests

### Test File: `tests/visual-regression/screenshots.spec.js`

**Test Cases:**

1. **Page Screenshots**
   - Homepage screenshot comparison
   - Expression page screenshot comparison
   - Playground page screenshot comparison
   - Cheatsheet page screenshot comparison
   - 404 page screenshot comparison

2. **Component Screenshots**
   - SearchBox component
   - SearchResult component
   - CodeBox component (with and without errors)
   - MatchBox component
   - RegvizEmbed component
   - FlagSelector component (open and closed)

3. **Theme Variations**
   - Light mode screenshots
   - Dark mode screenshots
   - Theme transition screenshots

4. **Responsive Screenshots**
   - Desktop (1920x1080)
   - Laptop (1366x768)
   - Tablet (768x1024)
   - Mobile (375x667)

5. **State Variations**
   - Empty search state
   - Search results state
   - No results state
   - Loading states
   - Error states

---

## Performance Tests

### Test File: `tests/performance/load-time.spec.js`

**Test Cases:**

1. **Page Load Performance**
   - Homepage initial load time < 2 seconds
   - Expression page load time < 1.5 seconds
   - Playground page load time < 1.5 seconds
   - Time to First Byte (TTFB) < 0.5 seconds

2. **Bundle Size**
   - JavaScript bundle size < 500KB (gzipped)
   - CSS bundle size < 50KB (gzipped)
   - Total page weight < 1MB (gzipped)

3. **Runtime Performance**
   - Search response time < 100ms
   - Regex matching time < 50ms
   - Visual rendering time < 200ms
   - Frame rate > 60fps during interactions

4. **Large Dataset Performance**
   - Search with 1000+ regex patterns
   - Cheatsheet rendering with 50+ entries
   - Long regex visualization rendering

5. **Memory Usage**
   - No memory leaks during extended use
   - Heap size stays within acceptable limits
   - Garbage collection works properly

---

## Accessibility Tests

### Test File: `tests/accessibility/a11y.spec.js`

**Test Cases:**

### WCAG 2.1 Level AA Compliance

1. **Perceivable**
   - Text alternatives for images
   - Captions for videos (if any)
   - Color contrast ratios (4.5:1 for normal text, 3:1 for large text)
   - Resizable text up to 200%
   - Keyboard focus visible

2. **Operable**
   - All functionality keyboard accessible
   - No keyboard traps
   - Sufficient time to read content
   - No flashing content (> 3 times per second)
   - Navigation help available

3. **Understandable**
   - Page titles unique and descriptive
   - Labels and instructions clear
   - Error messages clear and specific
   - Consistent navigation and identification

4. **Robust**
   - Compatible with assistive technologies
   - Valid HTML markup
   - Proper ARIA attributes
   - Screen reader compatibility

### Specific Tests

5. **Screen Reader Tests**
   - NVDA compatibility
   - JAWS compatibility
   - VoiceOver compatibility
   - TalkBack compatibility

6. **Keyboard Navigation**
   - Tab order logical
   - All interactive elements reachable
   - Focus management works
   - Skip links present

7. **Color Independence**
   - Information not conveyed by color alone
   - Focus indicators not color-dependent
   - Error states not color-dependent

---

## Security Tests

### Test File: `tests/security/security.spec.js`

**Test Cases:**

1. **XSS Prevention**
   - Test markdown rendering sanitizes HTML
   - Test user input in search is sanitized
   - Test regex pattern input is sanitized
   - Test URL parameters don't execute scripts

2. **Content Security Policy**
   - Verify CSP headers are set
   - Test inline scripts are blocked
   - Test eval() usage is prevented

3. **Dependency Vulnerabilities**
   - Run npm audit
   - Check for known vulnerabilities
   - Update vulnerable packages

4. **Data Privacy**
   - No sensitive data in localStorage
   - No tracking without consent
   - Cookies handled properly

5. **HTTPS**
   - All resources loaded over HTTPS
   - Mixed content prevented

---

## Test Execution Plan

### Development Phase

**Daily:**
- Run unit tests on every commit
- Run component tests on every commit
- Run linter before commit (pre-commit hook)

**Weekly:**
- Run integration tests
- Run visual regression tests
- Update snapshots if needed

**Per Feature:**
- Run full test suite before merging
- Manual QA testing
- Cross-browser testing

### CI/CD Pipeline

**On Every Pull Request:**
1. Run unit tests
2. Run component tests
3. Run integration tests
4. Run linter
4. Check TypeScript types
5. Run npm audit
6. Build production bundle

**On Every Merge to Main:**
1. Run full test suite
2. Run E2E tests
3. Run visual regression tests
4. Run accessibility tests
5. Run security tests
6. Performance benchmarking
7. Deploy to staging environment
8. Run smoke tests on staging

**On Deployment to Production:**
1. Run smoke tests
2. Monitor for errors
3. Check performance metrics
4. Run synthetic monitoring tests

### Release Phase

**Before Major Release:**
1. Full test suite execution
2. Cross-browser testing (Chrome, Firefox, Safari, Edge)
3. Cross-device testing (Desktop, Tablet, Mobile)
4. Accessibility audit
5. Security audit
6. Performance audit
7. Load testing
8. User acceptance testing (UAT)

---

## Test Coverage Goals

### Coverage Targets

| Type | Minimum Target | Ideal Target |
|------|---------------|--------------|
| Statements | 80% | 90% |
| Branches | 75% | 85% |
| Functions | 80% | 90% |
| Lines | 80% | 90% |

### Component Coverage

| Component Type | Coverage Target |
|---------------|----------------|
| Pages | 90% |
| Layout Components | 85% |
| Post Components | 85% |
| Utility Components | 80% |
| Mixins | 90% |
| Utilities/Helpers | 95% |

### Critical Path Coverage

Critical user flows must have 100% coverage:
- Search functionality
- Regex expression viewing
- Playground functionality
- Navigation
- Error handling

---

## Testing Tools & Framework

### Unit Testing

- **Framework:** Jest
- **Vue Testing:** @vue/test-utils
- **Configuration:** jest.config.js

### Component Testing

- **Framework:** Jest + @vue/test-utils
- **Snapshot Testing:** Jest snapshots
- **DOM Testing:** @testing-library/vue (optional)

### Integration Testing

- **Framework:** Jest + @vue/test-utils
- **Mocking:** jest.mock
- **Stubbing:** Sinon (optional)

### End-to-End Testing

- **Framework:** Cypress or Playwright
- **Configuration:** cypress.config.js or playwright.config.js

### Visual Regression Testing

- **Tool:** Percy or Chromatic
- **Alternative:** Storybook + Chromatic

### Performance Testing

- **Tool:** Lighthouse CI
- **Bundle Analysis:** webpack-bundle-analyzer
- **Runtime:** Chrome DevTools Performance

### Accessibility Testing

- **Tool:** axe-core
- **Browser Extensions:** axe DevTools
- **Screen Readers:** NVDA, VoiceOver

### Security Testing

- **Tool:** npm audit, Snyk
- **XSS Testing:** DOMPurify testing
- **CSP Testing:** CSP Evaluator

### Code Quality

- **Linting:** ESLint
- **Formatting:** Prettier
- **Type Checking:** TypeScript (if migrated)

### CI/CD

- **CI Platform:** GitHub Actions or GitLab CI
- **Artifacts:** Test reports, Coverage reports, Screenshots

---

## Test Data

### Sample Test Data

Create test fixtures in `tests/fixtures/`:

1. **regex-data.fixture.js** - Sample regex data for testing
2. **markdown.fixture.js** - Sample markdown content
3. **search-results.fixture.js** - Sample search results

### Mock Data

Mock external dependencies:
- API calls (if any)
- LocalStorage
- Clipboard API
- File system reads

---

## Test Environment Setup

### Local Development

```bash
# Install dependencies
npm install

# Run unit tests
npm run test:unit

# Run component tests
npm run test:component

# Run integration tests
npm run test:integration

# Run all tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### CI/CD Configuration

**GitHub Actions Example:**

```yaml
name: Test Suite

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '14'
      - run: npm ci
      - run: npm run lint
      - run: npm run test:unit -- --coverage
      - run: npm run test:component
      - run: npm run test:integration
      - run: npm run build
```

---

## Maintenance & Updates

### Regular Tasks

1. **Update snapshots** after intentional UI changes
2. **Review and update flaky tests**
3. **Keep test dependencies updated**
4. **Review coverage reports monthly**
5. **Update test data as features change**

### Test Debt

Track and manage test debt:
- Document areas needing better test coverage
- Prioritize critical paths
- Schedule time to pay down test debt

---

## Conclusion

This comprehensive test plan provides a structured approach to ensuring the quality and reliability of the i-Hate-Regex application. By following this plan, the team can:

1. Catch bugs early in development
2. Prevent regressions
3. Ensure consistent user experience
4. Maintain high code quality
5. Build confidence in deployments
6. Support rapid iteration and feature development

Remember: Tests are living documents that should evolve with the application. Regular review and updates to this test plan will ensure it remains relevant and effective.

---

**Document Version:** 1.0  
**Last Updated:** January 2026  
**Next Review:** March 2026  
**Maintained By:** Development Team
