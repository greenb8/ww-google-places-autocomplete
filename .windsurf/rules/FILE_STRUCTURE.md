---
trigger: always_on
---

# File & Directory Structure

To ensure consistency and ease of navigation, all components in this project will follow a standardized directory structure.

## Component Directory

Each new component should be created within its own directory inside the `/components` root folder. The directory name should be in `kebab-case` and clearly describe the component.

### Standard Structure

```
/components
└── /my-custom-button
    ├── /src
    │   └── wwElement.vue
    ├── ww-config.js
    └── package.json
```

### File Descriptions

- **`/my-custom-button`**: The root directory for the component.
- **`src/`**: This directory contains the source Vue files for the component.
- **`wwElement.vue`**: The main Vue component file. For a section component, this would be `wwSection.vue`.
- **`ww-config.js`**: The WeWeb configuration file that defines the component's editable properties and settings.
- **`package.json`**: The component's `package.json` file, containing metadata like its name, version, and dependencies (if any).

This standardized structure ensures that all necessary files are logically grouped and easily discoverable.
