interface PostOffice {
  postMessage(message: { type: string; payload?: unknown }): void;
  setState(state: unknown): void;
  getState(): unknown;
}

/**
 * acquireVsCodeApi() may only be called ONCE per webview lifetime.
 * Cache the result at module level so every call to postToExtension
 * and onExtensionMessage shares the same instance.
 */
let _vscodeApi: PostOffice | undefined;

function getVsCodeApi(): PostOffice | undefined {
  if (_vscodeApi) {
    return _vscodeApi;
  }
  const acquire = (window as unknown as { acquireVsCodeApi?: () => PostOffice }).acquireVsCodeApi;
  if (acquire) {
    _vscodeApi = acquire();
  }
  return _vscodeApi;
}

export function postToExtension(message: { type: string; payload?: unknown }): void {
  const api = getVsCodeApi();
  if (api) {
    api.postMessage(message);
  }
}

export function onExtensionMessage(
  handler: (event: MessageEvent) => void
): () => void {
  const api = getVsCodeApi();
  if (!api) {
    return () => undefined;
  }
  window.addEventListener('message', handler);
  return () => window.removeEventListener('message', handler);
}
