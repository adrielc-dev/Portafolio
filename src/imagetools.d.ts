// Tipos de los imports con presets de vite-imagetools (ver vite.config.ts).
declare module '*?portrait' {
  const picture: import('./data/types').Picture
  export default picture
}

declare module '*?shot' {
  const picture: import('./data/types').Picture
  export default picture
}

declare module '*?phone' {
  const picture: import('./data/types').Picture
  export default picture
}

/** Año del build, definido en vite.config.ts */
declare const __BUILD_YEAR__: number
