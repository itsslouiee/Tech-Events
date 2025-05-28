# CSS Naming Conventions

## Overview

This document outlines the CSS naming conventions to be followed across the Tech-Events frontend project to maintain consistency and prevent conflicts.

## Naming Convention: BEM (Block Element Modifier)

### Basic Structure

```
.block__element--modifier
```

### Examples

```css
/* Block */
.event-card {
}
.profile-page {
}
.login-form {
}

/* Element */
.event-card__title {
}
.event-card__description {
}
.profile-page__header {
}

/* Modifier */
.event-card--featured {
}
.event-card__button--primary {
}
.profile-page__button--disabled {
}
```

## Component-Specific Prefixes

Each component should have its own prefix to prevent conflicts:

| Component    | Prefix           |
| ------------ | ---------------- |
| Login        | `login-page__`   |
| Event Detail | `event-detail__` |
| Profile      | `profile-page__` |
| Sign Up      | `signup-page__`  |
| Admin        | `admin-page__`   |
| Form         | `form-page__`    |

## Common Patterns

### Layout Classes

```css
.component-name__container {
}
.component-name__wrapper {
}
.component-name__section {
}
```

### Form Elements

```css
.component-name__input {
}
.component-name__label {
}
.component-name__button {
}
.component-name__error {
}
```

### Status Classes

```css
.component-name__status--active {
}
.component-name__status--inactive {
}
.component-name__status--pending {
}
```

### Responsive Classes

```css
.component-name__container--mobile {
}
.component-name__container--tablet {
}
.component-name__container--desktop {
}
```

## Best Practices

1. **Use Semantic Names**

   - Choose names that describe the purpose, not the appearance
   - Example: `event-card__title` instead of `event-card__large-text`

2. **Keep Names Short but Descriptive**

   - Avoid overly long class names
   - Example: `event-card__img` instead of `event-card__profile-picture-image`

3. **Use Consistent Casing**

   - Use kebab-case for all class names
   - Example: `event-card__submit-button` instead of `eventCard__submitButton`

4. **Avoid Generic Names**

   - Always prefix generic terms with component name
   - Example: `event-card__container` instead of just `container`

5. **State Classes**
   - Use `is-` or `has-` prefix for state classes
   - Example: `event-card__button--is-disabled`

## Media Queries

Use component-specific media query classes:

```css
@media (max-width: 768px) {
  .component-name__container {
    /* Mobile styles */
  }
}
```

## Utility Classes

For utility classes that are used across components, use a `u-` prefix:

```css
.u-hidden {
}
.u-visible {
}
.u-flex {
}
.u-grid {
}
```

## Color Variables

Use semantic color names in CSS variables:

```css
:root {
  --color-primary: #170e4b;
  --color-secondary: #757575;
  --color-error: #c62828;
  --color-success: #2e7d32;
}
```

## Spacing

Use consistent spacing variables:

```css
:root {
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
}
```

## File Organization

1. Each component should have its own CSS file
2. Name CSS files to match their component:
   - `LoginPage.css` for `LoginPage.jsx`
   - `EventDetail.css` for `EventDetail.jsx`

## Import Order

1. Reset/Normalize
2. Variables
3. Utility classes
4. Component styles
5. Media queries

## Documentation

1. Add comments for complex selectors
2. Document any non-obvious class names
3. Keep a list of commonly used classes in this document

## Example Implementation

```css
/* LoginPage.css */
.login-page__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-md);
}

.login-page__form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.login-page__input {
  padding: var(--spacing-sm);
  border: 1px solid var(--color-primary);
}

.login-page__button {
  background-color: var(--color-primary);
  color: white;
}

.login-page__button--is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .login-page__container {
    padding: var(--spacing-sm);
  }
}
```
