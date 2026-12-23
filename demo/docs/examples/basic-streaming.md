---
layout: docs
title: "The basics of streaming"
eleventyNavigation:
  key: "Basic Streaming"
  parent: "Examples"
  order: 2
---

At the fundamental level, streaming responses always have this flow:
1. Intercept a navigation that can be streamed
2. Make a `fetch` request for that navigation, using a custom MIME type for the `Accepts` header
3. Write the streamed response to the designated `stream-target`

# Marking a navigation as streamable

When a `form` or `a` element have a `data-stream-target`, that element’s triggered navigation will (generally) be considered for streaming navigation (check the Guidelines for caveats)

<stream-target>
  <?marker name="example-1">

  <form action="/example-1" method="put" data-stream-target>
    <label>Enter your name</label>
    <input name="name">
    <button type="submit">
      Stream in a response
    </button>
  </form>
</stream-target>

```html {.example}
<stream-target>
	<!-- Form that streams a response -->
	<form action="/example" data-stream-target><!-- ... --></form>
	
	<!-- Regular form -->
	<form action="/example"><!-- ... --></form>
	
	<!-- Link that streams a response -->
	<a href="/example" data-stream-target><!-- ... --></a>
	
	<!-- Regular link -->
	<a href="/example"><!-- ... --></a>
</stream-target>
```

Using an attribute to explicitly designate a streamable navigation is important because:
- it is opt-in, so you can control when streaming is desired
- It is easier to determine what requests a streamed response

By default, an element with a `stream-target` uses the closest ancestor `<stream-target>` element (similar to the relationship to `input` and `form`). Similar to [the `form` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/form), you can set the `stream-target` attribute to be the `id` of its target `<stream-target>`, which can be anywhere in the document

```html {.example}
<stream-target id="my-custom-id">
	<!-- ... -->
</stream-target>

<form action="/example" data-stream-target="my-custom-id">...</form>
<a href="/example" data-stream-target="my-custom-id">... </a>
```

Often, you can get away with wrapping your entire page in a single `stream-target`, since the `<?marker` elements control the actual placement.
