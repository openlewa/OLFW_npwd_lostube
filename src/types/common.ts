export interface ServerPromiseResp<T = undefined> {
  errorMsg?: string;
  status: 'ok' | 'error' | undefined;
  data?: T;
}

export interface LostUbeVideo {
  id: string;
  title: string;
  author: string;
  description: string;
  duration: string;
  tags: string[];
  url: string;
  thumbnail?: string | null;
  isStream?: boolean;
}
