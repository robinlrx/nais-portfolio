import { type SanityDocument } from "next-sanity";
import { notFound } from "next/navigation";
import NextImage from 'next/image'
import Fallback from "@/app/components/layout/Fallback";
import { HOMEPAGE_QUERY } from "@/constants/queries";
import { fetchQuery } from "@/lib/fetchQuery";
import LocalizedBody from "@/app/components/layout/LocalizedBody";
import ColorTag from "@/app/components/ui/ColorTag";
import ButtonLink from "@/app/components/ui/ButtonLink";
import Link from "next/link";
import { Image } from "next-sanity/image";
import ProjectPreview from "@/app/components/project/ProjectPreview";

type Props = {
	params: Promise<{ locale: string }>;
};

export default function HomePage({ params }: Props) {
	return (
		<Fallback>
			<HomeContent params={params} />
		</Fallback>
	);
}

async function HomeContent({ params }: Props) {

	const { locale } = await params;

	const homepage = await fetchQuery<SanityDocument | null>({
		query: HOMEPAGE_QUERY,
		params: { locale },
	});
	// console.log('homepage:', homepage)
	

	if (!homepage) {
		notFound();
	}

	const otherLocale = locale === "fr" ? "en" : "fr";
	const heroTitle = homepage.heroTitle?.[locale] ?? homepage.heroTitle?.[otherLocale];
	const introTags = homepage.intro_tags?.[locale] ?? homepage.intro_tags?.[otherLocale];
	const introContent = {
		heading: homepage?.intro_content?.heading?.[locale] ?? homepage?.intro_content?.heading?.[otherLocale],
		body: homepage?.intro_content?.body?.[locale] ?? homepage?.intro_content?.body?.[otherLocale]
	}

	return (
		<main className="min-h-screen">
			{/* 1. Section Hero : Plein écran (Largeur & Hauteur) */}
			<section className="relative w-full h-screen text-white flex items-center justify-center p-4 overflow-hidden">
    
				<video className="absolute inset-0 z-0 h-full w-full object-cover object-center" autoPlay loop muted preload="none">
					<source src={homepage.bgVideo} type="video/mp4"></source>
				</video>

				{/* Contenu au premier plan */}
				<div className="relative p-8">
					{/* shadow */}
					<div className="absolute -inset-x-12 inset-y-0 bg-black/40 rounded-3xl blur-2xl z-0" />

					<div className="relative z-10 flex flex-col md:flex-row justify-center items-center md:items-stretch gap-8">
						<NextImage src={"/logo_nais-hoang_cartouche-blanc.png"} alt={"Logo Nais Hoang"} width={200} height={300} />
						<div className="border h-auto hidden md:block" />
						<div className="font-hago flex flex-col justify-between">
							{heroTitle.map((title: string, index: number) => (
								<h1 className="text-3xl" key={index}>{title}</h1>
							))}
						</div>
					</div>
				</div>
			</section>


			<section className="main-container flex flex-col justify-center items-center gap-6">
				<div className="flex justify-center items-center gap-2 pb-4">
					<ColorTag color="yellow" className="-rotate-5">
						<p>{introTags[0]}</p>
					</ColorTag>
					<ColorTag color="fushia" className="rotate-7 text-nowrap">
						<p>{introTags[1]}</p>
					</ColorTag>
					<ColorTag color="blue" className="-rotate-3">
						<NextImage src="/logo_nais-hoang_blanc.svg" alt="Logo Nais Hoang" width={150} height={200} />
					</ColorTag>
				</div>
				
				<h1 className="text-4xl font-hago leading-tight text-center">{introContent.heading}</h1>
				<LocalizedBody value={introContent.body} className="max-w-[600px] md:text-center text-xl"/>

				<div className="gap-2 flex flex-col md:flex-row justify-center items-center w-full md:w-auto">
					<ButtonLink color="blue" text={locale === "fr" ? "Voir le showreel" : "See the showreel"} href={""} stretch/>
					<ButtonLink color="yellow" text={locale === "fr" ? "Proposer un brief" : "Provide a brief"} href={""} stretch/>
					<ButtonLink text={locale === "fr" ? "M'écrire" : "Write to me"} href={""} stretch/>
				</div>
			</section>

			<section>
				<div className="main-container">
					<h1 className="text-4xl font-hago leading-tight">{locale === "fr" ? "Séléction de projets" : "Selected projects"}</h1>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
					{homepage.projects?.map((project: SanityDocument) => (
						<Link key={project._id} href={`/${locale}/projects/${project.slug.current}`} className="group">
							<ProjectPreview src={"https://placehold.co/600x400/png"} alt={project.title?.[locale] ?? ""} duration={project.duration} client={project.client} title={project.title?.[locale] ?? ""} />
						</Link>
					))}
				</div>

				<div className="main-container py-0 mt-20 mb-10">
					<div className="bg-blue text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 px-4 md:px-10 py-4 md:py-8 group">
						<div className="w-full md:w-auto">
							<p className="uppercase font-open-sans font-bold text-xs tracking-wider mb-1 hidden md:block">
								{locale === "fr" ? "Motion design · identité visuelle · illustration" : "Motion design · visual identity · illustration"}
							</p>
							<h2 className="font-hago text-3xl md:text-5xl flex items-center gap-3">
								{locale === "fr" ? "Envie d'en voir plus ?" : "Want to see more?"}
							</h2>
						</div>
						<ButtonLink color="yellow" text={locale === "fr" ? "Voir tous les projets" : "See all project"} href={`/${locale}/projects`}/>
					</div>
				</div>
			</section>

			<section className="main-container">
				<h1 className="text-4xl font-hago leading-tight">{locale === "fr" ? "Dernières actualités" : "Latest News"}</h1>
			</section>
		</main>
	);
}
