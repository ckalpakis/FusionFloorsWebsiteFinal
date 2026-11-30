// Vitest does not apply the react-server export condition, so the real
// server-only package would throw on import. Next.js still resolves the
// empty server build of that package for the app itself.
export {};
