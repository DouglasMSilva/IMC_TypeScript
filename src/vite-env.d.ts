/// <reference types="vite/client" />

// Permite importar arquivos CSS e CSS Modules
declare module '*.css';
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}
