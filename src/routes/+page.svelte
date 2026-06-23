<script>
  import Hero from '$lib/components/Hero.svelte';
  import Navbar from '$lib/components/Navbar.svelte';
  import ChevronIcon from '@iconify-svelte/ion/chevron-down';
</script>

<div class="page">
  <Navbar />
  <Hero />
  <ChevronIcon class="btn-scroll" color="var(--dim-text-color)" height="2em" />
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
  }

  .btn-scroll:hover {
    color: var(--text-color);
  }
</style>
