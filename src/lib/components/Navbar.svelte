<script lang="ts">
  import logo from '$lib/assets/logo.png';
  import { setLocale } from '$lib/paraglide/runtime';
  import { m } from '$lib/paraglide/messages.js';
</script>

<nav class="container">
  <div class="nav-inner">
    <img class="nav-logo" src={logo} alt="Noodles Services Logo" />
    <div class="nav-links">
      <a href="#">{m.biography()}</a>
      <a href="#">{m.projects()}</a>
      <a href="#">{m.services()}</a>
      <a href="#">{m.blog()}</a>
      <a href="#">{m.contact()}</a>
    </div>
  </div>
</nav>

<style>
  .nav-inner {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2rem;
  }

  .nav-logo {
    max-width: 2.3rem;
  }

  .nav-links {
    display: flex;
    gap: 2rem;
  }

  .nav-links a {
    text-transform: uppercase;
    text-decoration: none;
    color: var(--text-color);
    font-size: 1.1rem;
    font-weight: 600;
    padding: 8px 0;
    transition: color 250ms ease;
  }

  .nav-links a:hover {
    color: var(--primary-color);
  }
</style>
