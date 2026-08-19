import { r as editions } from "./site-data-CESFzPfs.mjs";
import { A as notFound, f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/moots._slug-Zf41dZOk.js
var $$splitComponentImporter = () => import("./moots._slug-CjpM731T.mjs");
var Route = createFileRoute("/moots/$slug")({
	loader: ({ params }) => {
		const edition = editions.find((e) => e.slug === params.slug);
		if (!edition) throw notFound();
		return { edition };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: "Edition not found — Meridian Moot Court Society" }, {
			name: "robots",
			content: "noindex"
		}] };
		const { edition } = loaderData;
		const title = `${edition.edition} ${edition.title} (${edition.year})`;
		return { meta: [
			{ title: `${title} — Meridian Moot Court Society` },
			{
				name: "description",
				content: `${edition.theme}. ${edition.dates}.`
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: `${edition.theme}. ${edition.dates}.`
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
