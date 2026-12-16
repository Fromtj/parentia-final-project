import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const LAYERS = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];

// A slice may import only from layers strictly below its own. Inside a slice use relative paths.
const fsdRules = LAYERS.map((layer, index) => {
  const forbidden = LAYERS.slice(0, layer === 'shared' || layer === 'app' ? index : index + 1);
  const patterns = [
    {
      group: ['@/*/*/*', '!@/shared/**', '!@/app/**'],
      message: 'Import a slice through its public API (index.ts).',
    },
  ];
  if (forbidden.length > 0) {
    patterns.push({
      group: forbidden.flatMap((name) => [`@/${name}`, `@/${name}/**`]),
      message: `FSD: "${layer}" cannot import from this layer (or from a sibling slice).`,
    });
  }
  return {
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: { 'no-restricted-imports': ['error', { patterns }] },
  };
});

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts'] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  ...fsdRules,
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['src/shared/api/storage.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'localStorage', message: 'Use the repositories from @/shared/api.' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
];

export default config;
