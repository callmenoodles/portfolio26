<script lang="ts">
  import BlogPostPreview from '$lib/components/blog/BlogPostPreview.svelte';
  import Header from '$lib/components/blog/Header.svelte';

  let { data } = $props();
  let mouseX = $state(0);
  let mouseY = $state(0);

  function handleMouseMove(event: MouseEvent) {
    mouseX = event.clientX;
    mouseY = event.clientY;
  }
</script>

<svelte:head>
  <title>Blog - Noodles Services</title>
</svelte:head>

<svelte:window onmousemove={handleMouseMove} />
<div class="bg-light" style="--mouse-x: {mouseX}px; --mouse-y: {mouseY}px"></div>

<Header url="/" text="Home" />

<div class="blog-container">
  {#each data.posts as { slug, title, description, date } (date)}
    <BlogPostPreview {slug} {date} {title} {description} />
  {/each}
</div>

<style>
  .blog-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2rem;
  }

  :global(.bg-light) {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 1;
    background: radial-gradient(
      512px circle at var(--mouse-x) var(--mouse-y),
      rgba(180, 180, 180, 0.1),
      transparent 100%
    );
  }
</style>
