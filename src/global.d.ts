// Type declarations for CSS modules (Vite handles CSS imports automatically)
declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}