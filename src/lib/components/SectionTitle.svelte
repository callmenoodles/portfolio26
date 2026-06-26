<script lang="ts">
  let { title } = $props();
</script>

<div class="section-title-container">
  <h2 class="section-title">{title}</h2>
</div>

<style>
  .section-title-container {
    display: flex;
    justify-content: center;
    padding-top: 5rem;

    @media (max-width: 640px) {
      padding-top: 2rem;
    }
  }

  .section-title {
    position: relative;
    font-size: 1.7rem;
    letter-spacing: 0.1em;
    font-weight: 600;
    text-transform: uppercase;
    text-align: center;
    display: flex;
  }

  .section-title::after {
    content: '';
    width: 100%;
    height: 1px;
    background: linear-gradient(to right, transparent 20%, var(--primary-color), transparent 80%);
    position: absolute;
    bottom: -0.1em;
    left: 0;
  }
</style>
