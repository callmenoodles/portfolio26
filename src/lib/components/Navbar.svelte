<script lang="ts">
  import { resolve } from '$app/paths';
  import logo from '$lib/assets/logo.png';
  import { m } from '$lib/paraglide/messages.js';
  import { animateScroll } from 'svelte-scrollto-element';
</script>

<nav class="container">
  <div class="nav-inner">
    <img class="nav-logo" src={logo} alt="Noodles Services Logo" />
    <div class="nav-links">
      <a on:click={() => animateScroll.scrollTo({ element: '#biography' })}>{m.biography()}</a>
      <a on:click={() => animateScroll.scrollTo({ element: '#services' })}>{m.services()}</a>
      <a on:click={() => animateScroll.scrollTo({ element: '#projects' })}>{m.projects()}</a>
      <a href={resolve('/blog')}>{m.blog()}</a>
      <a on:click={() => animateScroll.scrollTo({ element: '#footer' })}>{m.contact()}</a>
    </div>
  </div>
</nav>

<style>
  .nav-inner {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2rem 0;
  }

  .nav-logo {
    max-width: 2.3rem;
  }
</style>
