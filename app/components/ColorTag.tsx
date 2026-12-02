import { colorStyles } from "@/constants/button.styles";
import type { Color } from "@/constants/button.styles";

type ColorTagProps = {
	children: React.ReactNode
	color: keyof Color
	className?: string
}

const ColorTag = ({ children, color, className }: ColorTagProps) => {
	return (
		<div className={`rounded-full px-3 py-1 text-3xl sm:px-4 sm:py-1.5 font-hago border-2 ${colorStyles[color]} ${className}`}>
			{children}
		</div>
	)
}

export default ColorTag