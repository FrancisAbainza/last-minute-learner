const backendBaseUrl = process.env.FLASK_API_URL ?? "http://localhost:5000";

export function backendApiUrl(path: string): URL {
  const baseUrl = backendBaseUrl.endsWith("/")
    ? backendBaseUrl
    : `${backendBaseUrl}/`;

  return new URL(path.replace(/^\/+/, ""), baseUrl);
}
