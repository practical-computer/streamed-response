---
layout: docs
title: "Home"
eleventyNavigation:
  key: "Home"
  order: 1
---

Streamed responses are a **straightforward, standards-based** approach to dynamically insert content into a page with as little Javascript, client/server communication, or custom architecting as possible.

It uses the upcoming (but polyfilled) out-of-order streaming APIs to replace invisible `<?marker` processing instructions with content that is defined later:

```html {.example}
  <div>
    <?marker name="placeholder">
  </div>
  
  ...
  
  <template for="placeholder">
    Here is some <em>HTML content</em>!
  </template>
```

Standard links and forms can be designated to request streamed responses:

```html {.example}
<a href="/example" data-stream-target>...</a>
<form action="/example" data-stream-target>...</form>
```

Similar to modern `form` elements, the `stream-target` can be an ancestor, or decoupled from the triggering element:

```html {.example}
<stream-target id="my-custom-id">
	<!-- Form that streams a response -->
	<form action="/example" data-stream-target>...</form>
	
	<!-- Regular form -->
	<form action="/example">...</form>
</stream-target>


<a href="/example" data-stream-target="my-custom-id">...</a>
```

Programmatic calls are also supported by setting a `streamTarget` in their `info`:

```js {.example}
navigation.navigate("/example", { info: { streamTarget: "my-custom-id" }})
```

Event handlers on the `Navigation API` wait for `navigate` events sourced from these designated elements or programmatic calls, then make a `fetch` request for a streamed response. The response is appended to the `<stream-target>`:

```js {.example}
navigation.addEventListener("navigate", (event) => {
	//...
	
	event.intercept({
		// ...
		const response = await fetch(event.destination, {
			headers: {"Accept": "application/vnd.streamed-response+html"},
			body: event.formData
		})
		
		response.textStream().pipeTo(streamTarget.streamAppendHTMLUnsafe());
	})
})
```

And that's...kind of it? With this approach:
* You don't need to write a lot of boilerplate code
* You don't need to invest or mitigate a library's networking stack
* You get to use the exact client-side libraries and tools you want to
* You're just writing HTML, which can be debugged by *pasting it directly onto the document you're working on*
* Progressive enhancement and reusing your HTML are baked in, since it's all HTML
* AJAX, `fetch`, `form`, link navigations are all supported, since they all funnel through the `Navigation API`

Want to learn more?
- Read the ethos
- [See some examples](/examples)
- Review the Prior Art and References
