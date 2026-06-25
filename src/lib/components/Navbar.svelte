<script lang="ts">
  import { resolve } from '$app/paths';
  import logo from '$lib/assets/logo.png';
  import { m } from '$lib/paraglide/messages.js';
  import { smoothScrollTo } from '$lib/helpers';
</script>

<nav class="container">
  <div class="nav-inner">
    <img class="nav-logo" src={logo} alt="Noodles Services Logo" />
    <div class="nav-links">
      <button onclick={() => smoothScrollTo('#biography')}>{m.biography()}</button>
      <button onclick={() => smoothScrollTo('#services')}>{m.services()}</button>
      <button onclick={() => smoothScrollTo('#projects')}>{m.projects()}</button>
      <a href={resolve('/blog')}>{m.blog()}</a>
      <button onclick={() => smoothScrollTo('#footer')}>{m.contact()}</button>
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
