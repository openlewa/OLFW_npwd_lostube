export const isEnvBrowser = (): boolean => !(window as any).invokeNative;

export const buildRespObj = <T>(
  data: T | undefined,
  status: 'ok' | 'error' = 'ok',
  errorMsg?: string
) => ({
  status,
  data,
  errorMsg,
});
