// This Fontsource package ships no type declarations for its CSS entry points.
declare module '@fontsource-variable/big-shoulders-display/*';

interface ImportMetaEnv {
  /** Web3Forms access key for the contact form (public by design). Form hidden when absent. */
  readonly PUBLIC_WEB3FORMS_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
