/// <reference types="@resolid/dev/env" />

declare namespace NodeJS {
  export interface ProcessEnv {
    readonly SERVER_PORT: number | undefined;

    readonly RX_CACHE_REDIS: string;

    readonly RX_DB_HOST: string;
    readonly RX_DB_PORT: number;
    readonly RX_DB_USER: string;
    readonly RX_DB_PASSWORD: string;
    readonly RX_DB_DATABASE: string;
    readonly RX_DB_SSL: boolean;
    readonly RX_DB_TABLE_PREFIX: string;

    readonly RX_COOKIE_SECRET: string;
    readonly RX_TURNSTILE_SECRET: string;

    readonly RX_MAIL_FROM: string;
    readonly RX_MAIL_HOST: string;
    readonly RX_MAIL_PORT: number;
    readonly RX_MAIL_USER: string;
    readonly RX_MAIL_PASSWORD: string;

    readonly RX_SUPPORT_EMAIL: string;

    readonly RX_PROXY: number;
    readonly RX_PROXY_COUNT: number;
  }
}

interface ImportMetaEnv {
  readonly VITE_TURNSTILE_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
