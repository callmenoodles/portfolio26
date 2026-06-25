export const slugFromPath = (path: string) => {
  return path.match(/([\w-]+)\.(svelte\.md|md|svx)/i)?.[1] ?? null;
};

// FIXME: Padding top and scroll to top of element
export const smoothScrollTo = (selector: string) => {
  document.querySelector(selector)?.scrollIntoView({
    block: 'start',
    behavior: 'smooth'
  });
};
