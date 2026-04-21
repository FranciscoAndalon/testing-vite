import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement } from 'react';

type RenderOptions = Parameters<typeof render>[1];
export function setupUserEvent(ui: ReactElement, options?: RenderOptions) {
    const user = userEvent.setup();
    return {
        ...render(ui, options),
        user,
    };
}