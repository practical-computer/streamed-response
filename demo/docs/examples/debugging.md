---
layout: docs
title: "Debugging streamed responses"
eleventyNavigation:
  key: "Debugging"
  parent: "Examples"
  order: 6
---

## You can copy/paste your responses directly onto a page

Since streamed responses are HTML and reuse the browser’s behavior for template for and marker processing instructions, debugging and iterating on a specific streamed response can be done by adding it to the page you’re already rendering.

### Example: debugging error mappings from the server

Let’s say there is a specific error mapping that needs debugged or refined. The streamed response can be copied from the browser’s developer tools…

```html {.example}
<template for="new-favorite-movie-target">
  <li>Wildwood</li>
  <?marker name="new-favorite-movie-target">
</template>
```

And added to the page when developing
``` hmtl {.example}
<streamed-target>
  <!-- ... -->
  <section>
    <h2>Favorite movies</h2>
    <ul>
      <li><small>Waiting for submissions</small></li>
      <?marker name="new-favorite-movie-target">
    </ul>

    <form action="/add-movie" method="post" data-stream-target>
      <label>
        The last movie you saw: <input name="name">
      </label>
      <button type="submit">Add</button>
    </form>
  </li>

  <!-- ... -->

  <template for="new-favorite-movie-target">
    <li>Wildwood</li>
    <?marker name="new-favorite-movie-target">
  </template>
</stream-target>
```

The streamed response can be iterated on until it’s good to go, all by reloading the page without needing to re-submit the form.

## Redirects

<wa-callout>
Redirects were initially discarded, but have ultimately been kept in in order to follow the behavior of the rest of the browser. Keeping streamed responses in line with traditional form submissions and browser navigations means emulating their behavior of following redirects.
</wa-callout>

One common bug you'd run into with redirects is when a request is redirected due to access control checks. While that redirected request can be made, that *doesn't necessarily* mean that there needs to be a subsequent response. Some ways a streamed response could be crafted after such a redirect:
- The streamed response is empty, nothing happens
- A Custom Element with a dialog is returned, letting the user know the request was not allowed

The streamed response request only accepts the custom MIME Type, and it is the server's responsibility to respond to the `Accept` types appropriately. This includes not sending full documents when a streamed response to a request is what is accepted.
