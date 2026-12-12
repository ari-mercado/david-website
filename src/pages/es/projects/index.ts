import type { APIRoute } from "astro";
import { redirectPortfolio } from "~/lib/portfolio-redirect";

export const prerender = false;

export const GET: APIRoute = (context) => redirectPortfolio(context, "es");
