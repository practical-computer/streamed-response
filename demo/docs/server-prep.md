---
layout: docs
title: "Preparing your server for streamed responses"
eleventyNavigation:
  key: "Preparing your server"
  order: 4
---

## Setting up the MIME type

<wa-callout>
  See the MIME type documentation for more details
</wa-callout>

* Properly detect requests that `Accepts` the streamed responses MIME type
* For a streamed response, set the `Content-Type` to the MIME Type

## Do not use other content types as fallbacks

It is **not recommended** to support or render any other content types for requests with `Accepts: application/vnd.streamed-response+html`. This is to help avoid injecting full documents due to misconfiguration.

## Progressive Enhancement

Since the `Navigation API` is used to craft a new request on existing elements that trigger navigations, it is highly recommended to add HTML fallbacks for routes that take in Streamed Responses. This can be as simple as a redirect or rendering a fallback page, but it allows the site to progressively enhance based on browser support.
