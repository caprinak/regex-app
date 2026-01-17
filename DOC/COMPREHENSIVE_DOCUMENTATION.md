# iHateRegex - Comprehensive Documentation

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development Guide](#development-guide)
- [Data Structure](#data-structure)
- [API Reference](#api-reference)
- [Deployment](#deployment)
- [Contributing](#contributing)

## Overview

**iHateRegex** is a regex cheatsheet and visualizer designed to help developers understand regular expressions through interactive visualization and comprehensive explanations. The motto is "don't just use; understand."

The project provides a web-based platform where users can:
- Browse a collection of common regex patterns
- Visualize regex patterns using regexper
- Test regex patterns against sample strings
- Learn how each part of a regex expression works
- Access detailed markdown explanations for each pattern

**Live Site**: https://ihateregex.io

## Features

### Core Features
- **Visual Regex Representation**: Interactive diagrams showing how regex patterns work
- **Testing Area**: Live regex testing with matched string highlighting
- **Cheatsheet**: Collection of commonly used regex patterns
- **Regex Code Highlighting**: Syntax highlighting for regex patterns
- **Markdown Documentation**: Detailed explanations for each regex pattern
- **Embed Support**: Embeddable regex visualizations for external sites

### User Features
- Dark mode support
- Responsive design for mobile and desktop
- Search functionality for regex patterns
- Telegram chat support for community

### Planned Features
- Playground page for creating custom expressions
- User authentication and saved regex patterns

## Architecture

### Application Flow

```
User Request → Nuxt Server → Static Data → Component Rendering
                ↓
         Regexper.js (visualization)
                ↓
         Interactive Testing
```

### Data Flow

1. **Static Data**: All regex patterns are stored in `/static/regex/data.json`
2. **Dynamic Pages**: Routes are generated based on regex IDs
3. **Visualizations**: regexper.js renders interactive diagrams
4. **Testing**: Client-side regex matching against sample strings

### Component Hierarchy

```
layouts/
└── default.vue

pages/
├── index.vue (home page)
├── cheatsheet/
│   └── index.vue (all patterns)
├── expr/
│   ├── index.vue (regex list)
│   └── _id.vue (single regex detail)
├── donate.vue
└── playground.vue

components/
├── post-components/
│   ├── RegexVisualizer.vue
│   ├── RegexTester.vue
│   └── ...
└── utils/
```

## Tech Stack

### Core Framework
- **Nuxt.js 2.14**: Vue.js framework for server-side rendering
- **Vue.js 2.x**: Progressive JavaScript framework

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **@nuxtjs/tailwindcss**: Tailwind integration for Nuxt
- **Sass/SCSS**: CSS preprocessor for custom styles
- **@nuxtjs/color-mode**: Dark mode support

### Visualization & Functionality
- **regexper.js**: Regular expression visualization
- **regex-colorize**: Regex syntax highlighting
- **vue-fuse**: Fuzzy search functionality
- **vue-text-highlight**: Text highlighting for matches
- **vue-awesome**: Icon components
- **autosize**: Auto-resizing textarea

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Husky**: Git hooks
- **lint-staged**: Pre-commit linting

### Build & Deployment
- **Webpack**: Module bundler
- **cross-env**: Cross-platform environment variables
- **Docker**: Containerization support

## Project Structure

```
i-hate-regex-master/
├── assets/                 # Static assets (images, fonts)
│   └── styles/            # SCSS stylesheets
│       ├── main.scss      # Main stylesheet
│       └── tailwind.scss  # Tailwind imports
├── components/            # Vue components
│   ├── post-components/  # Post/page specific components
│   ├── utils/            # Utility components
│   └── color.vue.backup  # Backup files
├── layouts/              # Nuxt layouts
├── middleware/           # Nuxt middleware
├── mixins/               # Vue mixins
├── pages/               # Page routes
│   ├── cheatsheet/     # Cheatsheet pages
│   ├── expr/           # Regex pattern pages
│   │   ├── index.vue  # Pattern list
│   │   └── _id.vue    # Single pattern detail
│   ├── index.vue      # Home page
│   ├── donate.vue     # Donation page
│   └── playground.vue # Regex playground
├── plugins/            # Nuxt plugins
├── static/            # Static files
│   └── regex/         # Regex data
│       ├── data.json  # All regex patterns
│       ├── cheatsheet.json  # Reference cheatsheet
│       └── markdown/  # Detailed explanations
├── store/             # Vuex store
├── Dockerfile         # Docker configuration
├── entrypoint.sh      # Docker entrypoint
├── netlify.toml       # Netlify configuration
├── nuxt.config.js     # Nuxt configuration
├── package.json       # Dependencies and scripts
└── README.md          # Project README
```

## Getting Started

### Prerequisites
- Node.js 12.x or higher
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/geongeorge/i-hate-regex.git
cd i-hate-regex
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Development server**
```bash
npm run dev
# or
yarn dev
```
The app will be available at http://localhost:3600

4. **Production build**
```bash
npm run build
npm run start
# or
yarn build
yarn start
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run start:dev` | Start production server in staging mode |
| `npm run generate` | Generate static site |
| `npm run generate:dev` | Generate static site for development |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix linting issues |

## Development Guide

### Adding New Regex Patterns

1. **Edit `/static/regex/data.json`**

Add a new entry following this structure:

```json
{
  "id": "pattern-slug",
  "title": "Pattern Name",
  "tagline": "Short description",
  "description": "Brief explanation used as meta description",
  "regex": "^pattern$",
  "flag": "gm",
  "matchText": [
    "valid-match-1",
    "valid-match-2",
    "invalid-match-1",
    "invalid-match-2"
  ],
  "cheatRegex": [
    "/^/",
    "/$/",
    "/[a-z]/"
  ],
  "embedHeight": 300,
  "tags": ["category1", "category2"]
}
```

2. **Create markdown explanation**

Create `/static/regex/markdown/pattern-slug.md`:

```markdown
# Pattern Name

Detailed explanation of how this regex works.

## How it works

Breakdown of each component:
- `^` - Matches start of string
- `pattern` - The main pattern
- `$` - Matches end of string

## Examples

Show valid and invalid matches with explanations.
```

3. **Test locally**

Visit `http://localhost:3600/expr/pattern-slug` to verify.

### Component Development

#### Creating a New Component

1. Create component in `/components/`
2. Follow Vue.js 2.x conventions
3. Use Tailwind CSS for styling
4. Ensure dark mode compatibility

#### Component Example

```vue
<template>
  <div class="my-component">
    <slot />
  </div>
</template>

<script>
export default {
  name: 'MyComponent',
  props: {
    prop: {
      type: String,
      required: true
    }
  }
}
</script>

<style lang="scss" scoped>
.my-component {
  @apply p-4;
}
</style>
```

### Styling Guide

#### Tailwind CSS Usage
- Use utility classes for layout
- Keep component-specific styles in SCSS
- Maintain dark mode with `dark:` prefix

#### Custom SCSS
- Main styles in `/assets/styles/main.scss`
- Import common variables
- Follow BEM naming convention

### Debugging

#### Common Issues

**Tailwind "stage" error**
- Tailwind v3+ removed the `stage` option
- Remove `stage` property from tailwind.config.js

**Sass deprecation warnings**
- Sass v3+ deprecates `@import`
- Consider migrating to `@use` and `@forward`
- Current build still works with warnings

**Regex visualization not loading**
- Check regexper.js is properly loaded
- Verify regex syntax is valid
- Check browser console for errors

## Data Structure

### data.json Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | string | Yes | URL-safe slug, no spaces |
| `title` | string | Yes | Page title |
| `tagline` | string | Yes | Short tagline |
| `description` | string | Yes | Brief description (meta description) |
| `regex` | string | Yes | The regex pattern |
| `flag` | string | Yes | Regex flags (g, m, i, etc.) |
| `matchText` | array | Yes | Test strings (valid and invalid) |
| `cheatRegex` | array | Yes | Reference patterns from cheatsheet.json |
| `embedHeight` | number | No | Embed height in pixels (default: 300) |
| `tags` | array | No | Category tags |

### cheatsheet.json

Contains reference regex patterns and their explanations. Used to build the `cheatRegex` array in each pattern.

### Markdown Structure

Each regex can have a detailed markdown file:
- Path: `/static/regex/markdown/{id}.md`
- Format: Standard markdown
- Purpose: Detailed explanation of how the regex works

## API Reference

### Dynamic Routes

#### Pattern List
```
GET /expr
```
Returns list of all regex patterns.

#### Pattern Detail
```
GET /expr/:id
```
Returns single regex pattern with visualization and explanation.

### Components

#### RegexVisualizer
Renders regexper.js visualization.

**Props:**
- `pattern` (string): The regex pattern
- `height` (number): Visualization height

**Example:**
```vue
<RegexVisualizer
  pattern="^[a-z0-9_-]{3,15}$"
  :height="300"
/>
```

#### RegexTester
Provides interactive regex testing.

**Props:**
- `pattern` (string): The regex pattern
- `flags` (string): Regex flags
- `testStrings` (array): Sample test strings

**Emits:**
- `match`: When pattern matches
- `no-match`: When pattern doesn't match

## Deployment

### Netlify Deployment

1. **Connect repository** to Netlify
2. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `.nuxt/dist/client`
3. **Environment variables**:
   - `NODE_ENV`: `production`

### Docker Deployment

1. **Build image**:
```bash
docker build -t ihateregex .
```

2. **Run container**:
```bash
docker run -p 3600:3600 ihateregex
```

### Static Site Generation

Generate static HTML for deployment to any static host:

```bash
npm run generate
```

Output will be in the `dist/` directory.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | `development` |
| `HOST` | Host address for dev server | `0.0.0.0` |
| `port` | Port number | `3600` |
| `site_type` | Site type (staging/production) | `production` |

## Contributing

### Contribution Workflow

1. **Fork** the repository
2. **Create** a feature branch
3. **Make** your changes
4. **Test** thoroughly
5. **Submit** a pull request

### Adding Regex Patterns

See [Adding New Regex Patterns](#adding-new-regex-patterns) above.

### Code Style

- Use ESLint and Prettier
- Follow Vue.js style guide
- Run `npm run lint:fix` before committing
- Husky hooks run linters automatically

### Community

- **Telegram**: https://t.me/ihateregex
- **GitHub Issues**: Report bugs and request features
- **Google Form**: Submit regex patterns

## License

This project is open source and available for contribution.

## Credits

- **Visualizer**: regexper - https://gitlab.com/javallone/regexper-static
- **Framework**: Nuxt.js - https://nuxtjs.org
- **Styling**: Tailwind CSS - https://tailwindcss.com

## Support

- **Documentation**: https://ihateregex.io
- **Chat**: https://t.me/ihateregex
- **Donate**: https://opencollective.com/ihateregex

## Future Enhancements

- User authentication system
- Save custom regex patterns
- Share regex playground links
- Advanced regex builder
- Code snippet export
- API for programmatic access
- Mobile app version
