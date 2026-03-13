---
layout: base.njk
# title: Home
---

## Blog Posts

{% for post in collections.all %}

<article>
<h3><a href="/posts/{{ post.data.slug }}/">{{ post.data.title }}</a></h3>

{% if post.data.image %}
<img src="{{ post.data.image }}" alt="{{ post.data.title }}" width="500"> 
{% endif %}

</article>
{% endfor %}