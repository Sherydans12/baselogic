import { seo } from './seo';

export const publicRoutes = Object.values(seo).map(({ path }) => path);
