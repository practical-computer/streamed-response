---
layout: docs
title: "The MIME Type"
eleventyNavigation:
  key: "The MIME Type"
  order: 3
---

All requests that want to accept a streamed response should use the following MIME Type:

```
application/vnd.streamed-response+html
```


**Requests** should set it as the value for the `Accepts`  header:

```
Accepts: application/vnd.streamed-response+html
```


**Responses** should set it as the value for the `Content-Type` header:

```
Content-Type: application/vnd.streamed-response+html
```


It is recommended to **not** include any fallback options for either of these headers. This is to help avoid injecting full documents due to misconfiguration.
