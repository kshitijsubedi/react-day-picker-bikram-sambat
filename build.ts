import { $ } from "bun";

const entrypoints = [
  "./src/index.tsx",
  "./src/locale/ne-NP.ts",
  "./src/locale/en-US.ts",
];

const external = ["react", "react-dom", "react-day-picker", "date-fns"];

const shared = {
  entrypoints,
  external,
  // Force production JSX runtime (react/jsx-runtime) instead of
  // development (react/jsx-dev-runtime) so the package works in SSR
  // and production environments.
  define: { "process.env.NODE_ENV": '"production"' },
  minify: { whitespace: true, syntax: true },
} as const;

// ESM
await Bun.build({
  ...shared,
  outdir: "./dist/esm",
  target: "node",
  format: "esm",
  splitting: true,
});

// CJS
await Bun.build({
  ...shared,
  outdir: "./dist/cjs",
  target: "node",
  format: "cjs",
  splitting: false,
});

await $`echo '{ "type": "commonjs" }' > dist/cjs/package.json`;

// Type declarations
await $`tsc --emitDeclarationOnly --outDir dist/esm --project tsconfig.build.json`;
await $`tsc --emitDeclarationOnly --outDir dist/cjs --project tsconfig.build.json`;

console.log("Build complete.");
