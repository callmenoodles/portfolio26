<script>
  import Hero from '$lib/components/Hero.svelte';
  import Navbar from '$lib/components/Navbar.svelte';
</script>

<div class="page">
  <Navbar />
  <Hero />
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
  }
</style>
