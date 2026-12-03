import { redirects } from '../data/redirects';
import { publicRoutes } from '../data/sitemap';

export const GET = () => {
  const aliases = [
    ...Object.entries(redirects),
    ...publicRoutes.filter((path) => path !== '/').map((path) => [`${path}/`, path]),
    ...publicRoutes.map((path) => [`${path.replace(/\/$/, '')}/index.html`, path]),
    ...Object.entries(redirects).flatMap(([path, target]) => [
      [`${path}/`, target],
      [`${path}/index.html`, target],
    ]),
  ];

  const rules = aliases.map(
    ([path, target]) => `location = ${path} { return 301 ${target}$is_args$args; }`,
  );

  return new Response(`${rules.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
