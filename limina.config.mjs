import { defineConfig } from 'limina';

export default defineConfig(({ mode } = {}) => {
  const isTsgo = mode === 'tsgo';

  return {
    scope: {
      checkers: {
        auto: {
          exclude: ['tests/**'],
          useTsgo: isTsgo,
        },
        ...(isTsgo
          ? {
              // scripts/tsconfig.json uses checkJs/JSDoc patterns that currently fail under @typescript/native-preview 7.0 preview.
              tsc: {
                include: ['scripts/tsconfig.json'],
              },
            }
          : {}),
      },
      source: {
        include: ['...', 'scripts/**/*.mjs', 'scripts/**/*.cjs'],
        exclude: [
          'node_modules',
          '.limina/**',
          'built/**',
          'lib/**',
          'tests/**',
          'src/lib/**/*.d.ts',
        ],
      },
    },
    source: {
      knip: true,
    },
    proof: {
      allowlist: [
        {
          file: 'scripts/failed-tests.d.cts',
          reason:
            'Ambient companion declaration for scripts/failed-tests.cjs; scripts/tsconfig.json includes only **/*.mjs and **/*.cjs.',
        },
      ],
    },
  };
});
