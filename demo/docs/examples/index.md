---
layout: docs
title: "Examples"
eleventyNavigation:
  key: "Examples"
  order: 3
---

Examples are always helpful, so here are a few (in order) to take a peek at:

<ol>
{%- for entry in collections.all | eleventyNavigation("Examples") %}
  <li>
    <a href="{{ entry.url }}">{{ entry.title }}</a>
  </li>
{%- endfor %}
</ol>
