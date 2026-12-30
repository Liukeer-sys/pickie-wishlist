import { pickie } from "./pickie-api";
import home from "./pickie.html";
import admin from "./admin.html";

type Env = Parameters<typeof pickie>[1] & {
  ASSETS: Fetcher;
  PICKIE_ADMIN_PASSWORD?: string;
};

function challenge() {
  return new Response("管理员登录后可访问", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Pickie Admin", charset="UTF-8"',
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

async function isAdmin(request: Request, password: string | undefined) {
  const credentials = request.headers.get("Authorization")?.match(/^Basic ([A-Za-z0-9+/=]+)$/i)?.[1];
  if (!credentials || !password || password.length < 24) return false;

  const encoder = new TextEncoder();
  const [actual, expected] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(credentials)),
    crypto.subtle.digest("SHA-256", encoder.encode(btoa(`admin:${password}`))),
  ]);
  return crypto.subtle.timingSafeEqual(actual, expected);
}

export default {
  async fetch(request: Request, env: Env) {
    const authorized = await isAdmin(request, env.PICKIE_ADMIN_PASSWORD);
    const response = await pickie(request, env, { home, admin }, { authorized, challenge });
    return response ?? env.ASSETS.fetch(request);
  },
};
