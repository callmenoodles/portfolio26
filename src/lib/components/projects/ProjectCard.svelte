<script lang="ts">
  let { title, description, url, tag } = $props();
  import { AOS } from 'svelte-animate-on-scroll';
</script>

<AOS animate="zoom-in" once={false} duration={300}>
  <a class="project-card-anchor" href={url}>
    <div class="project-card">
      <h3 class="project-title">{title}</h3>
      <p class="project-description">{description}</p>
      <p class="project-tag">{tag}</p>
    </div>
  </a>
</AOS>

<style>
  .project-card-anchor {
    text-decoration: none;
  }

  .project-card {
    border: 1px solid #151515;
    border-radius: 8px;
    padding: 1.4rem 1.2rem 1.2rem 1.2rem;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    width: 16rem;
    height: 10rem;
    transition: border-image var(--transition-duration) ease;
    background-color: var(--bg-color-card);
  }

  .project-card:hover {
    border-width: 1px;
    border-image: linear-gradient(to top, var(--primary-color), transparent) 1;
  }

  .project-title {
    margin: 0;
    font-size: 1.3em;
    color: var(--text-color);
    text-align: center;
  }

  .project-description {
    color: var(--dim-text-color);
    font-size: 1.1em;
    flex-grow: 1;
    text-align: center;
  }

  .project-tag {
    color: var(--text-color);
    font-size: 1em;
    margin: 0;
  }
</style>
