---
layout: docs
title: "Using Custom Elements instead of inline scripts"
eleventyNavigation:
  key: "Custom Elements"
  parent: "Examples"
  order: 5
---

## Why inline scripts are disabled

Supporting inline scripts for streamed responses increases the maintenance burden; so it is not enabled.

You would have to setup a CSP (or adjust your existing one), manage nonce-based checks for the inline scripts, and worry about escaping on the inline scripts.

## Why this library doesn’t provide extra operations

You can read more about this in the guidelines, but this library is designed to be a network primitive. The extra utilities and operations that other libraries provide are best handled by other libraries, because they can focus on solving those problems in the best ways specifically.

## Using Custom Elements instead

Instead, we recommend that you write or import Custom Elements that trigger these operations, which you can stream in your response to trigger them

```html {.example}
<set-attribute selector="#confirm-delete" name="open" value="true"></set-attribute>
<add-css-class selector=".favorite-movie" class="watched"></add-css-class>
<remove-attribute selector="currently-watching" name="watching"></remove-attribute>
```

You can use as many (or as little) of these kinds of custom elements that you need, and you can debug their behavior by inserting the elements directly into your document.

### Example: Setting an attribute after a delay

Setting an attribute after a delay is often required to help ensure animations happen. In this theoretical example `<set-attribute>` supports a `delay` attribute (in milliseconds)

```html {.example}
<set-attribute selector="#confirm-delete" name="open" value="true" delay="20"></set-attribute>
```


### Example: Practical Error Handling error mapping

[Practical Error Handling](https://github.com/practical-computer/practical-error-handling-js) maps errors to elements & containers using an [error mapping specification](https://github.com/practical-computer/practical-error-handling-js#error-mapping-specification), which is a JSON array of errors:

```json {.example}
// An array, since this is the collection of errors for this pass of data entry
[
  {
    "container_id": "dom-id-without-#", // the ID of the error container you want to append this error message to
    "element_to_invalidate_id": "dom-id-without-#", // the ID of the input that should be marked as invalid
    "message": "The error message to render", // The plaintext message used for the error
    "html_content": "<strong>Rich</strong> Markup", // an OPTIONAL HTML string that will be parsed using `DOMParser` and used as the message. If present, `message` is ignored
    "type": "error-type-key", //The identifier for what type of error this is
  },
  // ...
]
```

A Custom Element can be written (and will be part of the library soon!) that takes in this JSON payload and calls the `applyErrorMappingToForm` method for the target `form`

```html {.example}
<practical-error-mapping form="target-form-id">
  // An array, since this is the collection of errors for this pass of data entry
  [
    {
      "container_id": "dom-id-without-#", // the ID of the error container you want to append this error message to
      "element_to_invalidate_id": "dom-id-without-#", // the ID of the input that should be marked as invalid
      "message": "The error message to render", // The plaintext message used for the error
      "html_content": "<strong>Rich</strong> Markup", // an OPTIONAL HTML string that will be parsed using `DOMParser` and used as the message. If present, `message` is ignored
      "type": "error-type-key", //The identifier for what type of error this is
    },
    // ...
  ]
</practical-error-mapping>
