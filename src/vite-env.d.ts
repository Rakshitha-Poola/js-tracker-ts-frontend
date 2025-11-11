/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ACCESS_TOKEN: string;
  readonly VITE_API_URL?: string; // add more as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
