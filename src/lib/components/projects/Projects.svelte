<script lang="ts">
  import SectionTitle from '$lib/components/SectionTitle.svelte';
  import ProjectCard from '$lib/components/projects/ProjectCard.svelte';
  import { m } from '$lib/paraglide/messages';

  let { projects } = $props();
</script>

<section class="container" id="projects">
  <div class="projects-inner">
    <SectionTitle title={m.projects()} />
    <div class="project-container">
      {#each projects as project (project.title)}
        <ProjectCard
          title={project.title}
          description={project.description}
          url={project.url}
          tag={project.tag}
        />
      {/each}
    </div>
  </div>
</section>

<style>
  .container {
    display: flex;
    justify-content: center;
    margin-bottom: var(--section-gap);
  }

  .projects-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    max-width: 896px;
  }

  .project-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 1rem;
  }

  .projects-inner::before {
    content: '';
    position: absolute;
    top: 56%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50rem;
    height: 50rem;
    background: radial-gradient(circle at center, rgba(160, 160, 160, 0.1), transparent 70%);
    z-index: -1;
  }
</style>
