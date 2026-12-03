import type { PlatformName } from "@/components/PlatformMark";

/** Lookup keys for the "check it yourself" links. Not display copy, do not translate. */
export type ProofKey = "basescan" | "appstore" | "play" | "github";

export const locales = ["en", "ar", "de", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const rtlLocales: Locale[] = ["ar"];

export const localeNames: Record<Locale, string> = {
	en: "English",
	ar: "العربية",
	de: "Deutsch",
	zh: "中文",
};

export type Dictionary = {
	meta: {
		title: string;
		description: string;
		keywords: string[];
	};
	faq: {
		title: string;
		q1: string;
		a1: string;
		q2: string;
		a2: string;
		q3: string;
		a3: string;
		q4: string;
		a4: string;
		q5: string;
		a5: string;
		q6: string;
		a6: string;
		q7: string;
		a7: string;
	};
	a11y: {
		skipToContent: string;
		ambientSound: string;
		aiView: string;
	};
	breadcrumbs: {
		home: string;
		whatWeDo: string;
		ourWork: string;
		credentials: string;
		founder: string;
		projectIntake: string;
	};
	hero: {
		title: string;
		subtitle: string;
		rule: string;
		seeWork: string;
		projectIntake: string;
	};
	whatWeDo: {
		title: string;
		intro: string;
		features: string[];
	};
	ourWork: {
		title: string;
		intro: string;
		wallet: { title: string; description: string };
		id: { title: string; description: string };
		dashboard: { title: string; description: string };
		swapz: { title: string; description: string };
		events: { title: string; description: string };
		chess: { title: string; description: string };
		habibiPass: { title: string; description: string };
		uae971: { title: string; description: string };
		skyShield: { title: string; description: string };
		kilocorn: { title: string; description: string };
		life: { title: string; description: string };
		pqWallet: { title: string; description: string };
		btxscan: { title: string; description: string };
		qid: { title: string; description: string };
		pqWiki: { title: string; description: string };
		whiteLabel: { title: string; description: string };
		consulting: { title: string; description: string };
		footer: string;
	};
	credentials: {
		title: string;
		intro: string;
		items: { name: PlatformName; program: string }[];
		disclaimer: string;
	};
	founder: {
		title: string;
		bio: string;
		mission1: string;
		mission2: string;
	};
	intake: {
		title: string;
		description: string;
		button: string;
	};
	proof: {
		title: string;
		intro: string;
		items: { key: ProofKey; label: string; detail: string }[];
	};
	footer: {
		quote: string;
		copyright: string;
		privacy: string;
		terms: string;
		imprint: string;
		postQuantum: string;
		shipping: string;
		press: string;
	};
};

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
	en: () => import("./dictionaries/en").then((m) => m.default),
	ar: () => import("./dictionaries/ar").then((m) => m.default),
	de: () => import("./dictionaries/de").then((m) => m.default),
	zh: () => import("./dictionaries/zh").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
	return dictionaries[locale]();
}
