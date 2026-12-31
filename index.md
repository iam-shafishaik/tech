---
layout: default
title: SharePoint Online notes
description: Practical SharePoint Online guides, lessons, and troubleshooting notes.
---

<section class="intro">
  <p class="eyebrow">MICROSOFT 365 · FIELD NOTES</p>
  <h1>SharePoint Online, made more practical.</h1>
  <p class="lede">A growing collection of clear, useful notes on building, managing, and troubleshooting SharePoint Online.</p>
</section>

<section class="post-section" aria-labelledby="latest-heading">
  <div class="section-heading">
    <div>
      <p class="eyebrow">THE LIBRARY</p>
      <h2 id="latest-heading">Latest articles</h2>
    </div>
  </div>
  {% assign posts = site.posts %}
  {% if posts.size > 0 %}
    <div class="post-list">
      {% for post in posts %}
        <article class="post-card">
          <p class="post-date">{{ post.date | date: "%B %-d, %Y" }}</p>
          <h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
          {% if post.description %}
            <p>{{ post.description | escape }}</p>
          {% else %}
            <p>{{ post.excerpt | strip_html | truncatewords: 30 }}</p>
          {% endif %}
          <a class="read-link" href="{{ post.url | relative_url }}">Read article <span aria-hidden="true">→</span></a>
        </article>
      {% endfor %}
    </div>
  {% else %}
    <div class="empty-state">
      <span class="empty-icon" aria-hidden="true">✳</span>
      <h3>Your first article goes here.</h3>
      <p>Add a Markdown file to <code>_posts</code> using the date-title format. See the post template in <code>_templates</code>.</p>
    </div>
  {% endif %}
</section>
