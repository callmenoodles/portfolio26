import type { PageLoad } from './$types';
import projects from '$lib/data/projects.json';
import details from '$lib/data/details.json';

export const load: PageLoad = () => {
  return {
    projects,
    details
  };
};
