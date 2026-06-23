<script>
  import Hero from '$lib/components/Hero.svelte';
  import Navbar from '$lib/components/Navbar.svelte';
  import ChevronIcon from '@iconify-svelte/ion/chevron-down';
</script>

<div class="page">
  <Navbar />
  <Hero />
  <button class="btn-scroll">
    <ChevronIcon height="2em" />
  </button>
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
  }

  .btn-scroll {
    background: none;
    color: #303030;
    cursor: pointer;
    border: none;
    padding: 1em;
    transition: color var(--transition-duration) ease;
  }

  .btn-scroll:hover {
    color: var(--dim-text-color);
  }
</style>
