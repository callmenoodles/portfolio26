<script lang="ts">
  import Header from '#lib/components/blog/Header.svelte';

  let { data } = $props();
  let Content = $derived(data.component);
  let mouseX = $state(0);
  let mouseY = $state(0);

  function handleMouseMove(event: MouseEvent) {
    mouseX = event.clientX;
    mouseY = event.clientY;
  }
</script>

<svelte:head>
  <title>{data.frontmatter.title} - Blog - Noodles Services</title>
</svelte:head>

<svelte:window onmousemove={handleMouseMove} />
<div class="bg-light" style="--mouse-x: {mouseX}px; --mouse-y: {mouseY}px"></div>

<div class="page">
  <Header url="/blog" text="Posts" />
  <div class="container">
    <p class="post-date">{data.frontmatter.date}</p>
    <Content />
  </div>
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .container {
    width: 1006px;
    max-width: 1006px;

    @media (max-width: 1024px) {
      width: 85%;
      max-width: 85%;
    }
  }

  .container :global(a) {
    color: var(--primary-color);
  }

  .container :global(p):not(.post-date) {
    color: #ccc;
    font-size: 1.1em;
  }

  .post-date {
    color: var(--primary-color);
    margin: 0.5em 0;
  }
</style>
