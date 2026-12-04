# Storybook preview re-export reproduction

This is a minimal reproduction for Storybook 11 not detecting a
`definePreview()` result as CSF4 when it is re-exported from another module.

## Reproduce

From this directory:

```sh
pnpm install
pnpm storybook
```

Open the `Button` story. The configured `initialGlobals` and background
parameters are not applied when `.storybook/preview.ts` re-exports the shared
preview.

## Workaround

Replace `.storybook/preview.ts` with:

```ts
import { definePreview } from '@storybook/react-vite';
import preview from '../shared/preview';

export default definePreview(preview.input);
```

With this form, the `red` background is applied on the first story load.
