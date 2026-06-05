# Design System Extractor

Extract colors, typography, spacing, and component patterns from any Figma design. Generate design tokens, export JSON and CSS variables, and automatically create Figma Variables from your design system foundations.

## Features

### Design Analysis

* Extract Colors
* Extract Typography Styles
* Extract Spacing Values
* Detect Component Candidates

### Design Tokens

* Generate Color Tokens
* Generate Typography Tokens
* Generate Spacing Tokens
* Semantic Token Naming

### Export Options

* JSON Export
* CSS Variables Export
* Native Figma Variables

## Example Output

### Color Tokens

```json
{
  "color": {
    "white": "#FFFFFF",
    "black": "#000000",
    "red": "#FF1414"
  }
}
```

### CSS Variables

```css
:root {
  --color-white: #FFFFFF;
  --color-black: #000000;
  --color-red: #FF1414;
}
```

## How to Use

1. Open any Figma file
2. Run Design System Extractor
3. Review extracted design foundations
4. Export JSON or CSS
5. Create Figma Variables automatically

## Current Capabilities

* Color Extraction
* Typography Extraction
* Spacing Extraction
* Component Detection
* JSON Export
* CSS Export
* Figma Variables

## Roadmap

### v2.1

* Tailwind Export
* Tokens Studio Export

### v3.0

* AI Design System Auditor
* Semantic Token Recommendations
* Accessibility Recommendations

## Built With

* Figma Plugin API
* TypeScript

## License

MIT
