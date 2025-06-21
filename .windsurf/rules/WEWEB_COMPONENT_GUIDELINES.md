---
trigger: always_on
---

# WeWeb Component Development Guidelines

This document provides specific rules and best practices for creating custom components for the WeWeb platform, based on the official documentation.

## 1. Core File Structure

Every component must consist of two primary files:

1.  **`src/wwElement.vue`**: The Vue component that renders in the editor and the final application.
2.  **`ww-config.js`**: The configuration file that defines the component's editable properties and editor behavior.

## 2. `ww-config.js` Best Practices

This file is the bridge between your component and the WeWeb editor.

### Property Configuration

- **Declaration**: All user-editable data must be declared as a property in the `properties` object.
- **`type`**: Always specify the correct `type` (e.g., `Text`, `Color`, `Length`, `Object`, `Array`) to provide the user with the appropriate editor UI.
- **`defaultValue`**: Provide a sensible `defaultValue` for all properties.

### Feature Flags

- **Responsiveness**: For properties that should adapt to different screen sizes (e.g., font size, padding), add `responsive: true`.
- **Data Binding**: To allow a property to be bound to a data source, add `bindable: true`. For properties that will be bound to a collection for looping, use `bindable: 'repeatable'`.
- **Translation**: For text-based properties that need to support multiple languages, add `multiLang: true`.
- **Internal Properties**: For properties that are managed by the component and should not be visible in the editor panel (like arrays for dropzones), use `hidden: true`.

### Example Property

```javascript
// ww-config.js
{
  // ...
  properties: {
    title: {
      label: { en: 'Card Title' },
      type: 'Text',
      defaultValue: 'My Awesome Card',
      responsive: true,
      bindable: true,
      multiLang: true,
    },
  },
}
```

## 3. Vue Component (`wwElement.vue`) Best Practices

- **`content` Prop**: All data from the editor is passed through the single `content` prop. Access your properties via `this.content.propertyName`.
- **Translation**: To display a multi-language property, always use the `wwLib.wwLang.getText()` helper. Example: `{{ wwLib.wwLang.getText(content.title) }}`.
- **Dropzones**: To implement a dropzone, use the `<wwLayout>` component. You must provide a `path` prop that points to the corresponding array property in your `content` object. Ensure the `<wwLayout>` element has a minimum height and width to be a visible drop target.
- **Nested Elements**: To render a WeWeb element that is defined as a property (an `isWwObject`), use the `<wwElement>` component and bind the property object to it: `<wwElement v-bind="content.myElementProperty" />`.
- **Defensive Coding**: When a property is `bindable`, its data type can be changed by the user. Always write defensive code to handle unexpected data types gracefully (e.g., check if an array is actually an array before calling `.map()` on it).
