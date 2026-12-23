---
layout: docs
title: "Targeting content"
eleventyNavigation:
  key: "Targeting content"
  parent: "Examples"
  order: 3
---

Rather than an API for targeting the destination for content, such as:
- Append
- Prepend
- Set Contents
- Replace

This is **all** done, declaratively, using the browser’s built in `<template for>` and `<?marker` processing instructions to handle content targeting.

Below are examples of common targeting rules

## Append

```html
<ul class="favorite-movies">
	<li>Wildwood</li>
	<li>Project Hail Mary</li>
	<?marker name="favorite-movies-append">
</ul>
```

## Prepend

```html
<ul class="notes">
	<?marker name="favorite-movies-prepend">
	<li>Wildwood</li>
	<li>Project Hail Mary</li>
</ul>
```

## Set Contents

```html
<section class="watching">
	<?start name="currently-watching-content">
		<figure><!-- ... --></figure>
	<?end>
</section>
```

## Replace

```html
<h2>Active Memo</h2>
<?start name="note-1234-wrapper">
  <section id="note-1234" class="note">
    <p>Here is my note</p>
    <a href="/note-1234/edit" data-stream-target>
  </section>
<?end>
```
