/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_IK_URL_ENDPOINT: string
    readonly VITE_IK_PUBLIC_KEY: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
