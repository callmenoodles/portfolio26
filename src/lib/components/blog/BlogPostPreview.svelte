<script lang="ts">
  import { resolve } from '$app/paths';

  let { slug, date, title, description } = $props();
</script>

<div class="post-preview-container">
  <p class="post-preview-date">{date}</p>
  <a href={resolve(`/blog/${slug}`)}>
    <div class="post-preview">
      <h1 class="post-preview-title">{title}</h1>
      <p class="post-preview-description">{description}</p>
    </div>
  </a>
</div>

<style>
  a {
    text-decoration: none;
  }

  .post-preview-container {
    position: relative;
    width: 608px;

    @media (max-width: 640px) {
      width: 90%;
    }
  }

  .post-preview {
    padding: 1.5em;
    border: 1px dashed #252525;
    border-radius: 8px;
    box-sizing: border-box;
    background: var(--bg-color-card);
    transition: border var(--transition-duration) ease;
  }

  .post-preview:hover {
    border: 1px dashed var(--primary-color);
    cursor: pointer;
  }

  .post-preview-date {
    color: var(--primary-color);
    font-size: 1em;
    padding: 0 0.5em;
    margin: 0;
    position: absolute;
    top: -10px;
    left: 26px;
    background-color: var(--bg-color);
  }

  .post-preview-title {
    margin: 0;
    font-size: 1.3em;
    color: var(--text-color);
  }

  .post-preview-description {
    margin: 0.5em 0 0 0;
    color: var(--dim-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    overflow: hidden;
  }
</style>
