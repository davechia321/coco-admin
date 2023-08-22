import { FlattenSimpleInterpolation, ThemedCssFunction } from 'styled-components'

export type Color = string
export interface Colors {
	white: Color
	black: Color
	grey: Color
	link: Color

	bgColor: Color
	bgColor2: Color
	accordion: Color

	boxColor: Color
	footerPanel: Color
	footerBar: Color

	modalBg: Color
	modalOverlay: Color

	buttonPrimary: Color
	buttonPrimaryHover: Color
	buttonSecondary: Color
	buttonSecondaryHover: Color
	buttonWhite: Color
	buttonWhiteHover: Color

	strokeColor: Color
	strokeWhite: Color

	text: Color
	textGrey: Color

	disabled: Color
}

export interface Grids {
	sm: number
	md: number
	lg: number
}

declare module 'styled-components' {
	export interface DefaultTheme extends Colors {
		grids: Grids

		// shadows
		shadow1: string
		modalOpacity: number

		// media queries
		mediaWidth: {
			upToExtraSmall: ThemedCssFunction<DefaultTheme>
			upToSmall: ThemedCssFunction<DefaultTheme>
			upToMedium: ThemedCssFunction<DefaultTheme>
			upToLarge: ThemedCssFunction<DefaultTheme>
		}

		// css snippets
		flexColumnNoWrap: FlattenSimpleInterpolation
		flexRowNoWrap: FlattenSimpleInterpolation
	}
}
