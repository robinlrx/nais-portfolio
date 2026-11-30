import { type SanityDocument } from "next-sanity";
import { notFound } from "next/navigation";
import NextImage from 'next/image'
import Fallback from "@/app/components/Fallback";
import { HOMEPAGE_QUERY } from "@/constants/queries";
import { fetchQuery } from "@/lib/fetchQuery";
import LocalizedBody from "@/app/components/LocalizedBody";
import ColorTag from "@/app/components/ColorTag";
import ButtonLink from "@/app/components/ButtonLink";
import Link from "next/link";
import { Image } from "next-sanity/image";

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
	const introText = homepage.intro_text?.[locale] ?? homepage.intro_text?.[otherLocale];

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


			<section className="main-container flex flex-col justify-center items-center">
				<div className="flex flex-col justify-center relative">
					<ColorTag color="yellow" className="z-30 self-baseline">
						<p>{introTags[0]}</p>
					</ColorTag>
					<ColorTag
						color="fushia"
						className={`rotate-10 z-20 absolute top-0 ${
						locale === "fr"
							? "right-[5%] md:right-[2%]"
							: "right-[20%] md:right-[16%]"
						}`}
					>
						<p>{introTags[1]}</p>
					</ColorTag>
					<ColorTag
						color="blue"
						className={`-rotate-10 z-10 relative self-baseline ${
						locale === "fr"
							? "left-[25%] md:left-[30%]"
							: "right-[-10%] md:-top-1 md:right-[-20%]"
						}`}
					>
						<NextImage src="/logo_nais-hoang_blanc.svg" alt="Logo Nais Hoang" width={150} height={200} />
					</ColorTag>
				</div>

				<LocalizedBody value={introText} className="max-w-[600px] text-center text-xl my-8"/>

				<div className="gap-2 flex flex-wrap justify-center items-center">
					<ButtonLink text={locale === "fr" ? "Voir le showreel" : "See the showreel"} href={""}/>
					<ButtonLink text={locale === "fr" ? "J'ai un brief à proposer" : "I have a brief to propose"} href={""}/>
				</div>
			</section>

			<section>
				<div className="main-container">
					<h1 className="text-4xl font-hago leading-tight">{locale === "fr" ? "Séléction de projets" : "Selected projects"}</h1>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
					{homepage.projects?.map((project: SanityDocument) => (
						<Link
							key={project._id}
							href={`/${locale}/projects/${project.slug.current}`}
							className="group"
						>
							{project.video_poster && (
								<Image
									src={'https://placehold.co/600x400/png'} // project.video_poster
									alt={project.title?.[locale] ?? ""}
									width={700}
									height={394}
									className="w-full aspect-video object-cover"
								/>
							)}

							<div className="flex justify-center items-center gap-4 py-3 mb-6 text-black h-14">
								<div className="bg-black w-0.5 h-6 shrink-0"></div>

								<div className="flex items-center gap-3">
									<h2 className="text-2xl font-hago">
										{project.title?.[locale] ?? project.title?.[locale === "fr" ? "en" : "fr"]}
									</h2>

									<NextImage src="/fleur-projet-thumb.svg" alt="icone fleur" width={15} height={15} />

									<div className="flex flex-col uppercase text-sm">
										{project.client && <p>{project.client}</p>}

										{project.duration && (
											<div className="flex items-center gap-2">
												<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7.59 8.48" className="h-2"><path d="M0,4.24c0-1.04,0-2.08,0-3.12,0-.16,0-.32.04-.47C.18.1.62-.13,1.15.07c.12.05.23.1.34.17,1.81,1.04,3.62,2.09,5.44,3.14.1.06.21.13.3.2.48.38.48.94,0,1.32-.11.09-.23.16-.36.24-1.77,1.02-3.54,2.05-5.32,3.07-.19.11-.41.2-.62.25-.38.09-.72-.11-.83-.48-.06-.19-.09-.4-.09-.6C0,6.33,0,5.29,0,4.24Z"/>
												</svg>
												<p>{project.duration}</p>
											</div>
										)}
									</div>
								</div>

								<div className="bg-black w-0.5 h-6 shrink-0"></div>
							</div>
						</Link>
					))}
					</div>
			</section>
		</main>
	);
}
