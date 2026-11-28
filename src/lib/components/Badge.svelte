<script lang="ts">
  import { AOS } from 'svelte-animate-on-scroll';
  let { text } = $props();
</script>

<AOS animate="zoom-in" once={false}><div class="badge">{text}</div></AOS>

<style>
  .badge {
    border: 2px solid #151515;
    border-radius: 32px;
    padding: 5px 10px;
    color: var(--dim-text-color);
    font-size: 0.9em;
  }
</style>
