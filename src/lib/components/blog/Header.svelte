<script lang="ts">
  import { resolve } from '$app/paths';
  import logo from '#lib/assets/logo.png';

  let { url, text } = $props();
</script>

<header class="container">
  <a href={resolve('/')}><img class="nav-logo" src={logo} alt="Noodles Services Logo" /></a>
  <h2>I use Arch, btw.</h2>
  <a href={url} class="blog-back">{text}</a>
</header>

<style>
  .container {
    flex-direction: column;
    align-items: center;
  }

  header {
    width: 100vw;
    padding: 2rem 0;
    display: flex;
    justify-content: center;
    margin-bottom: 4rem;

    @media (max-width: 640px) {
      margin-bottom: 1rem;
    }
  }

  h2 {
    text-align: center;
    font-size: 1.3em;
  }

  .blog-back {
    text-decoration: underline;
    color: var(--dim-text-color);
    transition: color var(--transition-duration) ease;
  }

  .blog-back:hover {
    color: var(--primary-color);
  }

  .nav-logo {
    max-width: 2.3rem;
  }
</style>
