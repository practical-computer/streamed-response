---
layout: docs
title: "It's all the Navigation API"
eleventyNavigation:
  key: "The Navigation API"
  parent: "Examples"
  order: 4
---

Using the Navigation API means that all types of navigation requests go through the same processing flow

## `GET` forms

Since the `Navigation API` is used, `GET` forms reuse the same logic and require no extra adjustments for streaming responses once their `data-stream-target` attribute is set 

```html
<stream-target>
	<form method="get" data-streamed-response>
	<!-- ... -->
	</form>
</stream-target>
```


## Using with links

Since the `Navigation API` is used, `a` elements reuse the same logic and require no extra adjustments for streaming responses once their `data-stream-target` attribute is set 


```html
<stream-target>
	<a href="/example" data-stream-target><!-- ... --></a>
</stream-target>
```

## Programmatic triggering

Since the `Navigation API` is used, programmatic calls reuse the same logic and require no extra adjustments for streaming responses once their `info.StreamTarget` option is set:

```js
navigation.navigate("/example", { info: { streamTarget: "my-custom-id" }})
```
