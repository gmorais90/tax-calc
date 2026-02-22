const isProd = import.meta.env.PROD;

export const logger = {
  info: (...args: unknown[]): void => {
    if (!isProd) console.info('[INFO]', ...args);
  },
  warn: (...args: unknown[]): void => {
    if (!isProd) console.warn('[WARN]', ...args);
  },
  error: (...args: unknown[]): void => {
    console.error('[ERROR]', ...args);
  },
};
