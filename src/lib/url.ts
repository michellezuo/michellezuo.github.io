const BASE = import.meta.env.BASE_URL;

/** Make a site-root-relative path absolute, honouring the configured base. */
export const url = (path = ''): string => {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return (BASE + String(path).replace(/^\//, '')).replace(/([^:]\/)\/+/g, '$1');
};

/** Image inside public/images/. */
export const img = (file: string): string => url('images/' + file.replace(/^\/?images\//, ''));
