import { type RouteConfig, index } from "@react-router/dev/routes";

export default [
index("routes/home.tsx"),
route ("about", "routes/about.tsx"),
route("work", "routes/work.tsx"),
route("projects/:slug", "routes/project-detail.tsx"),
route("contact", "routes/contact.tsx"),
] satisfies RouteConfig;
