import Link from "next/link";
import { colorStyles } from "@/constants/button.styles";
import type { Color } from "@/constants/button.styles";

type ButtonLinkProps = {
	text: string;
	href: string;
	color?: keyof Color
	stretch?: boolean;
}

const ButtonLink = ({ text, href, color = 'black', stretch = false }: ButtonLinkProps ) => {
	return (
		<Link className={`rounded-full px-5 py-3 font-open-sans border text-center font-bold text-nowrap h-fit ${stretch && 'self-stretch md:self-auto'} ${colorStyles[color]}`} href={href}>
			{text}
		</Link>
	);
};

export default ButtonLink;