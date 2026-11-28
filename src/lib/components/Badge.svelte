<script lang="ts">
  let { text } = $props();
</script>

<div class="badge">{text}</div>

<style>
  .badge {
    border: 2px solid #151515;
    border-radius: 32px;
    padding: 5px 10px;
    color: var(--dim-text-color);
    font-size: 0.9em;
  }
</style>
