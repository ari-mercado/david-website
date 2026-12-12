import type { APIRoute } from "astro";
import { projectDefinitions } from "~/data/projects";
import { redirectPortfolio } from "~/lib/portfolio-redirect";

export const prerender = false;

export const GET: APIRoute = (context) => {
  const { params } = context;
  if (
    params.rest ||
    !projectDefinitions.some(({ slug }) => slug === params.project)
  ) {
    return new Response(null, { status: 404 });
  }
  return redirectPortfolio(context, "es");
};
