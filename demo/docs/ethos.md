---
layout: docs
title: "Ethos"
eleventyNavigation:
  key: "Ethos"
  order: 5
---

## A simple networking primitive

After working with:
* [RJS](https://github.com/rails/prototype-rails)
* [UJS/Mrujs](https://mrujs.netlify.app)
* [Turbo/Stimulus/Hotwire](https://hotwired.dev)
* [CableCar/CableReady](https://cableready.stimulusreflex.com)

And keeping tabs on:
* [ReActionView](https://reactionview.dev)
* [htmx and related hypermedia projects](https://htmx.org/essays/alternatives/)
* [Inertia](https://laravel.com/inertia)
* *and many others*

I am of the mindset that what actually needs to be solved here is having a simple networking primitive.

UJS and the like favor progressive enhancement, but are very top-down from the server. ReActionView, Hotwire, and Inertia add their own communication protocols and introduce morphing (which is a point of failure). `htmx` and other hypermedia projects try to expand the scope of the browser's navigation entrypoints past where the standard is.

And all of these libraries bring along code that *they* need, but you might not.

### Everything else can be solved by others, better

Other operations that these libraries support, such as attribute setting, browser navigation, etc. could be handled by Custom Elements. For example:

```html
<set-attribute selector="dialog.confirm" name="open" value="true" delay="200"></set-attribute>
```

This is also why streamed responses don’t support inline scripts: running inline scripts introduces security issues and makes maintenance much more difficult. You can get very far with just streaming Custom Elements.

While slightly clunkier; it is less clunky than trying to remember how your networking stack handles this. Removing these operations from a networking library allows you the flexibility to choose exactly what your app needs.

Plus, you can debug them directly in your markup without needing to go through the request loop all the time.

## Keep it simple

Dynamically updating a page & refreshing a page’s state should be as straightforward as possible & easy to debug. It doesn’t get much simpler than:

> Keep appending to a target, let the browser take it from here

Plus, you can always write your own Custom Elements for `streamed-response` if you disagree.
### Streamed responses always append

With the `<?marker` directive, you can do *whatever* you need to. Prepend/append/replace/set content; it’s all possible with standard HTML, as shown in the examples. All you need to do is stream that content into the document and the browser takes care of the rest.

### The server just sends content to the client

Rather than juggling selectors between the client & server, the client is the only thing that needs to know how to handle the streams.

While `<template for>` can only apply to markers on the same parent, this is easily solvable, You can either send responses directly to a specific `data-stream-target`, or wrap your entire page in a `stream-target` and never have to think about it

## It's all via the `Navigation` API + Custom Elements

Rather than adding event handlers across the app, we can now use the `Navigation` API to consistently handle streaming navigations. No matter what triggered the navigation, we can fetch a streamed response when:
- There is a `sourceElement` with a `data-stream-target`.
	- If there is no value, the `sourceElement` must have an ancestor `<stream-target>`
	- If there is a value for the `data-stream-target`, it must point to a `<stream-target>` element by its `id`
	- *If its a programmatic request, `info.streamTarget` is checked instead.*
- The navigation `canIntercept`
- The `navigationType` is `push`, since you can only move forward in a stream.
- The navigation is not a `downloadRequest` or `hashChange`

### It's a standard `fetch` with an `Accepts` header

The request is done as a native `fetch` request, setting the `Accepts` header to the custom MIME type, `application/vnd.streamed-response+html`. It does not include fallback `Accept` options for regular HTML requests to help avoid injecting full documents due to misconfiguration.

If the navigation has `formData`, the `fetch` uses the `POST` method. Otherwise, it's a `GET` request.
