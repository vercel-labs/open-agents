// eve wordmark, from @vercel/geistdocs (Apache-2.0) `LogoEveSvg`.
export function Logo({ className }: { readonly className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 169 53"
      fill="none"
      className={className}
      role="img"
      aria-label="eve"
    >
      <path
        fill="currentColor"
        d="M169 8.47h-51.39L81.73 53H70.36L113 0H169zM169 44.51v8.47h-45.87V44.5zM45.87 52.98H0V44.5h45.87zM38.66 30.55H0v-8.47h38.66z"
      />
      <path
        fill="currentColor"
        d="M169 30.55h-38.66v-8.47H169zM75.52 8.47H0V0h75.52z"
      />
    </svg>
  );
}
