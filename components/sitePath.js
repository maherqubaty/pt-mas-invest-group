
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function sitePath(path = "") {
  if (!path || !path.startsWith("/")) return path;

  if (!BASE_PATH) return path;

  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }

  return `${BASE_PATH}${path}`;
}
