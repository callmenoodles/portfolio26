<script lang="ts">
  import { resolve } from '$app/paths';
  import logo from '$lib/assets/logo.png';
  import BlogPostPreview from '$lib/components/blog/BlogPostPreview.svelte';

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

<nav class="container">
  <a href={resolve('/')}><img class="nav-logo" src={logo} alt="Noodles Services Logo" /></a>
  <h2>I tell computers what to do.</h2>
</nav>
<div class="blog-container">
  <BlogPostPreview
    date="2026-06-24"
    title="Example blog post title"
    description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur sunt quia vitae tempore unde ullam atque doloremque natus illo voluptates molestias dolorum aliquam expedita cumque, porro officia quasi minus laborum!"
  />
  <BlogPostPreview
    date="2026-06-24"
    title="Example blog post title"
    description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur sunt quia vitae tempore unde ullam atque doloremque natus illo voluptates molestias dolorum aliquam expedita cumque, porro officia quasi minus laborum!"
  />
</div>

<style>
  .container {
    flex-direction: column;
    align-items: center;
  }

  .blog-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  nav {
    width: 100vw;
    padding: 2rem 0;
    display: flex;
    justify-content: center;
  }

  h2 {
    text-align: center;
    font-size: 1.3em;
    margin-bottom: 5rem;
  }

  .nav-logo {
    max-width: 2.3rem;
  }

  .bg-light {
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
