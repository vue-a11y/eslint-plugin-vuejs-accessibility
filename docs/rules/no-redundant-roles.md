# no-redundant-roles

Some HTML elements have native semantics that are implemented by the browser. This includes default/implicit ARIA roles. Setting an ARIA role that matches its default/implicit role is redundant since it is already set by the browser.

## 🔧 Options

The default options for this rule allow an implicit role of `navigation` to be applied to a `nav` element as is [advised by W3](https://www.w3.org/WAI/GL/wiki/Using_HTML5_nav_element#Example:The_.3Cnav.3E_element). The options are provided as an object keyed by HTML element name; the value is an array of implicit ARIA roles that are allowed on the specified element.

```json
{
  "vuejs-accessibility/no-redundant-roles": [
    "error",
    {
      "nav": ["navigation"]
    }
  ]
}
```

### ✔ Succeed

```vue
<template>
  <div />
  <button role="presentation" />
  <a
    :href="disabled ? undefined : '/next'"
    :aria-disabled="disabled"
    role="link"
  >
    Next page
  </a>
</template>
```

A link can keep its explicit role when a binding explicitly returns `null` or
`undefined` and Vue removes `href`, as in the
[disabled link example](https://www.w3.org/TR/html-aria/#example-communicate-a-disabled-link-with-aria).
A choice between two URLs still has an implicit link role. This rule does not
infer the types of variables in the template.

### ❌ Fail

<!-- eslint-ignore -->

```vue
<template>
  <button role="button" />
  <img role="img" src="foo.jpg" />
</template>
```

## 📚 Resources

- [W3](https://www.w3.org/TR/html5/dom.html#aria-role-attribute)
