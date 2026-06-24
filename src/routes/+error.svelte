<script lang="ts">
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status} ({page.error?.message}) - Noodles Services</title>
</svelte:head>

<div class="error-page">
  <h1>{page.status}</h1>
</div>

<style>
  .error-page {
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
  }

  .error-page h1 {
    font-size: 13rem;
    margin: 0;
    line-height: 0.9;
    background: linear-gradient(#ffffff25, transparent 80%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .error-page::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50rem;
    height: 50rem;
    background: radial-gradient(circle at center, rgba(150, 150, 150, 0.11), transparent 70%);
    z-index: -1;
  }
</style>
