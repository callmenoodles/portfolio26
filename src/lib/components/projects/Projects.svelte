<script lang="ts">
  import SectionTitle from '#lib/components/SectionTitle.svelte';
  import ProjectCard from '#lib/components/projects/ProjectCard.svelte';
  import { m } from '#lib/paraglide/messages.js';
  import ExternalLinkIcon from '@iconify-svelte/tabler/external-link';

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
    <a href="https://github.com/callmenoodles" class="btn-projects-more">
      <span class="btn-projects-more-text">{m.view_github()}</span><span
        class="btn-projects-more-icon"
      >
        <ExternalLinkIcon height="1em" />
      </span>
    </a>
  </div>
</section>

<style>
  .container {
    display: flex;
    justify-content: center;
    padding-bottom: var(--section-gap);
  }

  .projects-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }

  .project-container {
    min-width: 0;
    display: grid;
    grid-gap: 1rem;

    grid-template-columns: 1fr 1fr 1fr;

    @media (max-width: 1024px) {
      grid-template-columns: 1fr 1fr;
    }

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
    }
  }

  .projects-inner::before {
    content: '';
    position: absolute;
    top: 56%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50rem;
    height: 50rem;
    background: radial-gradient(circle at center, rgba(200, 200, 200, 0.1), transparent 70%);
    z-index: -1;
  }

  .btn-projects-more {
    text-decoration: none;
    color: var(--text-color);
    font-weight: 600;
    font-size: 1em;
    border-radius: 32px;
    border: 1px solid #303030;
    padding: 0.35em 2rem;
    margin-top: 1rem;
    display: flex;
    align-items: center;
    gap: 0.4em;
    transition: border var(--transition-duration) ease;
  }

  .btn-projects-more:hover {
    border: 1px solid var(--dim-text-color);
  }

  .btn-projects-more-text:hover {
    color: var(--text-color);
  }

  .btn-projects-more-icon {
    display: flex;
    align-items: center;
    color: var(--primary-color);
    background-color: var(--bg-color-card);
  }
</style>
