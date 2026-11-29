import Link from "next/link";

type ButtonLinkProps = { text: string; href: string }

const ButtonLink = ({ text, href }: ButtonLinkProps ) => {
	return (
		<Link className="rounded-full px-3 py-1 text-lg sm:px-4 sm:py-1.5 font-open-sans border border-black bg-black text-white w-[250px] text-center font-bold text-nowrap" href={href}>
			{text}
		</Link>
	);
};

export default ButtonLink;