declare module "nuxt/server" {
  interface RequestEvent {
    waitUntil(promise: Promise<unknown>): void;
  }
}

export {};
