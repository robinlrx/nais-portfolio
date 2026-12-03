import { Image } from "next-sanity/image";

type Props = {
	src: string;
	alt: string;
	duration: string;
	client: string;
	title: string;
};

const ProjectPreview = ({src, alt, duration, client, title}: Props) => {
	return (
		<>
		<div className="relative">
			<Image
				src={src} // project.video_poster 'https://placehold.co/600x400/png'
				alt={alt}
				width={700}
				height={394}
				className="w-full aspect-video object-cover z-0"
			/>
			<div className="flex items-center gap-2 px-3 py-1 bg-black/70 text-white font-semibold rounded-full absolute z-10 right-0 bottom-0 mb-3 mr-3">
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7.59 8.48" className="h-2.5"><path d="M0,4.24c0-1.04,0-2.08,0-3.12,0-.16,0-.32.04-.47C.18.1.62-.13,1.15.07c.12.05.23.1.34.17,1.81,1.04,3.62,2.09,5.44,3.14.1.06.21.13.3.2.48.38.48.94,0,1.32-.11.09-.23.16-.36.24-1.77,1.02-3.54,2.05-5.32,3.07-.19.11-.41.2-.62.25-.38.09-.72-.11-.83-.48-.06-.19-.09-.4-.09-.6C0,6.33,0,5.29,0,4.24Z" fill="currentColor"/>
				</svg>
				<p>{duration}</p>
			</div>
		</div>

		<div className="flex flex-col py-3 mb-6 min-h-20 main-container">
			<p className="text-gray-500 uppercase font-bold">{client}</p>
			<h2 className="text-2xl font-hago">{title}</h2>

		</div>
	</>
)};

export default ProjectPreview;