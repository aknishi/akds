# @akds/website

## 1.5.1

### Patch Changes

- 66a7f1a: Fix direct links and refreshes returning a 404 on Vercel, make the hero title readable in dark mode, stop nesting live component previews inside card links, hide the marquee's duplicate items from keyboard and screen readers, derive the package count from the package data, and give every route its own page title.

## 1.5.0

### Minor Changes

- b29ae92: Add dataview page

### Patch Changes

- Updated dependencies [fec162d]
- Updated dependencies [fec162d]
- Updated dependencies [05bfdff]
- Updated dependencies [fec162d]
- Updated dependencies [fec162d]
- Updated dependencies [fec162d]
- Updated dependencies [06fb556]
- Updated dependencies [fec162d]
- Updated dependencies [fec162d]
- Updated dependencies [fec162d]
- Updated dependencies
- Updated dependencies [fec162d]
- Updated dependencies [fec162d]
- Updated dependencies [99cd504]
- Updated dependencies [88fd82c]
- Updated dependencies
- Updated dependencies [514c8bb]
- Updated dependencies [7b0781f]
- Updated dependencies [7b0781f]
  - @aknishi/akds-dataview@0.1.0
  - @aknishi/akds-tokens@2.2.0
  - @aknishi/akds-reactkit@1.8.0
  - @aknishi/akds-icons@1.4.0

## 1.4.2

### Patch Changes

- d217db8: Fix landing page marquee pause state
- 1400b66: Add auto trigger to interactive component previews
- 3608ceb: Add the new `background-primary-strong` and `border-neutral-strong` tokens to the Tokens page's semantic color reference.
- Updated dependencies [3608ceb]
- Updated dependencies [3608ceb]
- Updated dependencies [3608ceb]
  - @aknishi/akds-tokens@2.1.1
  - @aknishi/akds-reactkit@1.6.2

## 1.4.1

### Patch Changes

- Hero - Fix the shatter intro animation sometimes failing to play on a cold first visit (working only after a refresh). The reveal sequence now waits for fonts to finish loading and a couple of frames to settle before rendering tiles or starting its timers, instead of assuming the CSS animation started at the same moment the component mounted.
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @aknishi/akds-reactkit@1.6.1

## 1.4.0

### Minor Changes

- a2fb8fd: Update landing page transitions
- eef852e: Add more examples to component pages, add search bar, update logo

### Patch Changes

- 83f2a89: Website improvements: microanimations, expanded left nav items, search shortcut, section quick links, skip to content, breadcrumbs
- Updated dependencies [b117412]
  - @aknishi/akds-reactkit@1.6.0

## 1.3.0

### Minor Changes

- c829a8a: Add All tokens page to list all tokens in the tokens package

### Patch Changes

- 1db5a22: New Toast component.
  Separate component index page Feedback and Overlay sections in the website.
- b6c23f5: Fix component case in website and fix menu icon visibility in top nav
- Updated dependencies [20b0280]
- Updated dependencies [ccbc99b]
- Updated dependencies [6a913c7]
- Updated dependencies [84638da]
- Updated dependencies [1db5a22]
- Updated dependencies [dc0a2e6]
- Updated dependencies [c5e53c1]
- Updated dependencies [6a913c7]
- Updated dependencies [02fbb08]
  - @aknishi/akds-reactkit@1.5.0
  - @aknishi/akds-tokens@2.1.0

## 1.2.0

### Minor Changes

- 49214cc: Add new akds logo and favicon
- 6ba5637: Update component index page and mobile sidebar links to display component index and storybook links.

### Patch Changes

- Updated dependencies [6ba5637]
- Updated dependencies [6ba5637]
- Updated dependencies [2ef4fa6]
- Updated dependencies [6ba5637]
  - @aknishi/akds-reactkit@1.4.0

## 1.1.0

### Minor Changes

- 19bc308: Landing page updates

### Patch Changes

- Updated dependencies [26883a4]
- Updated dependencies [26883a4]
- Updated dependencies [26883a4]
- Updated dependencies [26883a4]
- Updated dependencies [26883a4]
  - @aknishi/akds-icons@1.3.0
  - @aknishi/akds-reactkit@1.3.1

## 1.0.0

### Major Changes

- Initial release of the AKDS marketing and documentation website, covering the landing page, getting started guide, component docs, tokens, icons, and design/accessibility guidelines.
- Deploy to production at www.akdesignsystem.com via Vercel.
