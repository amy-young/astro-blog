import { defineCollection, z } from "astro:content";

const postCollection = defineCollection({
	type: "content",
	schema: z.object({
		title: z.string(),
		description: z.string(),
		dateFormatted: z.string(),
		// Set when a published post gets a substantive revision. dateFormatted stays the
		// original publish date, so the post keeps its place in date-sorted lists.
		updatedFormatted: z.string().optional(),
		tags: z.array(z.string()).optional(),
		// REQUIRED as of 2026-09-09, was optional. A post without a hero ships a card
		// with no image on /posts and the homepage, and produces a link preview with
		// no image on LinkedIn, Slack and iMessage. That happened once and was only
		// caught by eye. Making it required turns it into a build failure instead.
		// Note it fails at `astro build`, NOT `astro check` — collection schemas are
		// validated when getCollection runs, and `astro check` only type-checks .astro
		// files. Verified 2026-09-09 by removing a heroImage: check reported 0 errors,
		// build threw InvalidContentEntryFrontmatterError "heroImage: Required".
		// deploy-staging.yml runs `astro check && astro build`, so it still cannot ship.
		// Deliberately NOT applied to the project collection: publications-intelligence
		// has no hero and is intentionally unlinked.
		heroImage: z.string(),
		// Opt-out for posts whose article body already carries an equivalent image
		// (e.g. an in-body architecture diagram) — heroImage still drives the /posts
		// and homepage cards, just not layouts/post.astro's .prj-hero.
		showHeroInArticle: z.boolean().optional(),
		// Optional two-line thesis (setup, payoff), shown as real text on the post page
		// and on cards. Carries the hook that used to be painted into hero images, so
		// illustrated heroes can stay wordless (added 2026-12-30).
		hook: z.array(z.string()).min(1).max(2).optional(),
		// Optional figure shown in the post header, between the description and the date.
		headerFigure: z.object({ src: z.string(), alt: z.string(), width: z.number().optional(), height: z.number().optional() }).optional(),
		// Optional title banner: a wide image with the title (and hook) painted in, shown at
		// the top of the post page in place of the text title and hook. The <h1> stays in
		// the DOM, visually hidden. heroImage stays the wordless card for /posts, the
		// homepage and og:image (trial on the cheapest-part post, 2026-12-31).
		// mobileSrc: optional portrait version served at 600px wide and under, where the
		// wide banner's painted hook drops below a readable size.
		headerImage: z.object({ src: z.string(), alt: z.string(), width: z.number().optional(), height: z.number().optional(), mobileSrc: z.string().optional(), mobileWidth: z.number().optional(), mobileHeight: z.number().optional() }).optional(),
	}),
});

const projectCollection = defineCollection({
	type: "content",
	schema: z.object({
		title: z.string(),
		description: z.string(),
		status: z.enum(["active", "beta", "building", "shipped"]),
		category: z.enum(["work", "personal"]),
		tags: z.array(z.string()).optional(),
		startDate: z.string().optional(),
		liveUrl: z.string().optional(),
		githubUrl: z.string().optional(),
		downloadUrl: z.string().optional(),
		heroImage: z.string().optional(),
		// Same three fields as the post collection, with the same meaning (added 2027-01-02,
		// first adopter personal-knowledge-system). heroImage stays the wordless card image.
		hook: z.array(z.string()).min(1).max(2).optional(),
		showHeroInArticle: z.boolean().optional(),
		headerImage: z.object({ src: z.string(), alt: z.string(), width: z.number().optional(), height: z.number().optional(), mobileSrc: z.string().optional(), mobileWidth: z.number().optional(), mobileHeight: z.number().optional() }).optional(),
	}),
});

export const collections = {
	post: postCollection,
	project: projectCollection,
};
