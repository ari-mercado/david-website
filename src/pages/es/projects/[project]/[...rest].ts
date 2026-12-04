import type { APIRoute } from "astro";
import { projectDefinitions } from "~/data/projects";
import { projectsPath } from "~/i18n/routes";

export const prerender = false;

export const GET: APIRoute = ({ params, redirect }) => {
  if (
    params.rest ||
    !projectDefinitions.some(({ slug }) => slug === params.project)
  ) {
    return new Response(null, { status: 404 });
  }
  return redirect(projectsPath("es"), 301);
};
