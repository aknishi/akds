export interface PackageEntry {
  name: string;
  tagline: string;
  description: string;
  install: string;
  usage?: string;
  storybookId?: string;
}

export const packages: PackageEntry[] = [
  {
    name: '@aknishi/akds-reactkit',
    tagline: 'React component library',
    description:
      'Themeable React components — Button, Combobox, Dialog, Tabs, and more — built on akds design tokens, with accessibility and keyboard support baked in.',
    install: 'npm install @aknishi/akds-reactkit',
    usage: `import { Button, ThemeProvider } from '@aknishi/akds-reactkit';

function App() {
  return (
    <ThemeProvider>
      <Button appearance="solid" emphasis="accented">
        Get started
      </Button>
    </ThemeProvider>
  );
}`,
    storybookId: 'overview--docs',
  },
  {
    name: '@aknishi/akds-dataview',
    tagline: 'Tables and cards for data',
    description:
      'One set of records shown as a table or as cards, with sorting, search, filters, selection, bulk actions, pagination, and loading states. Built on TanStack Table and akds components.',
    install: 'npm install @aknishi/akds-dataview',
    usage: `import { useDataView } from '@aknishi/akds-dataview';

const { TableView, Search, Pagination } = useDataView({ data, columns, pageSize: 10 });`,
    storybookId: 'dataview-dataview--docs',
  },
  {
    name: '@aknishi/akds-tokens',
    tagline: 'Design tokens',
    description:
      'The primitive and semantic color, spacing, typography, elevation, and breakpoint tokens that power every akds component — published as CSS custom properties and typed JS/TS values.',
    install: 'npm install @aknishi/akds-tokens',
    usage: `import '@aknishi/akds-tokens/css';
import { spacing, semanticColors } from '@aknishi/akds-tokens';`,
    storybookId: 'tokens-tokens-colors--docs',
  },
  {
    name: '@aknishi/akds-icons',
    tagline: 'Icon set',
    description:
      'SVG icon components generated from Material Symbols (Rounded), sized and colored with akds tokens.',
    install: 'npm install @aknishi/akds-icons',
    usage: `import { SearchIcon } from '@aknishi/akds-icons';

<SearchIcon size="md" />`,
    storybookId: 'icons-overview--docs',
  },
  {
    name: '@aknishi/create-akds-app',
    tagline: 'CLI scaffolding tool',
    description:
      'Scaffolds a new TypeScript + React + Vite app pre-wired with akds — routing, theming, and dark mode included from the first commit.',
    install: 'npx @aknishi/create-akds-app my-app',
    usage: `npx @aknishi/create-akds-app my-app
cd my-app
npm run dev`,
    storybookId: 'create-akds-app-overview--docs',
  },
];

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

/**
 * The number of packages as a lowercase word ("five"), for copy like
 * "Five packages, one monorepo". Derived from `packages` so the copy can't go
 * stale when one is added or removed; falls back to digits past twelve.
 */
export const packageCountWord = NUMBER_WORDS[packages.length] ?? String(packages.length);
