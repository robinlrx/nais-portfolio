"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Image } from "next-sanity/image";
import { type SanityDocument } from "next-sanity";

type RandomProjectProps = {
	otherProjects: SanityDocument[];
	locale: string;
	otherLocale: string;
};

const RandomProject = ({otherProjects, locale, otherLocale}: RandomProjectProps) => {
	const [nextProject, setNextProject] = useState<SanityDocument | null>(null);

	useEffect(() => {
		if (!otherProjects.length) return;

		const timer = setTimeout(() => {
			const randomIndex = Math.floor(Math.random() * otherProjects.length);
			setNextProject(otherProjects[randomIndex]);
		}, 0);

		return () => clearTimeout(timer);
	}, [otherProjects]);

	if (!nextProject) return null;

	const nextProjectTitle = nextProject.title?.[locale] ?? nextProject.title?.[otherLocale] ?? "";
	const nextProjectSlug = nextProject.slug?.current ?? "";
	const nextProjectPoster = nextProject?.video_poster;

	if (!nextProjectSlug) return null;

	return (
		<section className="main-container py-0 mb-6">
			<Link href={`/${locale}/projects/${nextProjectSlug}`} className="bg-yellow text-black flex flex-col-reverse md:flex-row items-center justify-between gap-6 px-4 md:px-10 py-4 md:py-8 group">
				<div className="w-full md:w-auto">
					<p className="uppercase font-open-sans font-bold text-xs tracking-wider mb-1">
						{locale === "fr" ? "Projet suivant" : "Next project"}
					</p>
					<h2 className="font-hago text-3xl md:text-5xl flex items-center gap-3">
						<span>{nextProjectTitle}</span>
						<span aria-hidden="true" className="font-sans font-normal text-2xl md:text-4xl transition-transform duration-200 group-hover:translate-x-1">→</span>
					</h2>
				</div>

				{nextProjectPoster && (
					<Image
						src={nextProjectPoster}
						width={480}
						height={270}
						alt={nextProjectTitle}
						className="w-full md:w-[380px] lg:w-[440px] aspect-video object-cover shrink-0"
					/>
				)}
			</Link>
		</section>
	);
};

export default RandomProject;