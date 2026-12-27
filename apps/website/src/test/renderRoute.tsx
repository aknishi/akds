import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ThemeProvider, ToastProvider } from '@aknishi/akds-reactkit';
import { AppRouter } from '../router';

/** Renders the real route table at `path`, with the same providers as App. */
export function renderRoute(path: string) {
  return render(
    <ThemeProvider theme="light">
      <ToastProvider>
        <MemoryRouter initialEntries={[path]}>
          <AppRouter />
        </MemoryRouter>
      </ToastProvider>
    </ThemeProvider>,
  );
}
