import { LitElement as _LitElement, css, unsafeCSS } from "lit";
import resetCss from "./reset.css?raw";

const resetStyle = css`${unsafeCSS(resetCss)}`;

export abstract class LitElement extends _LitElement {
	// Intercept Lit's class initialization lifecycle
	protected static override finalize() {
		const childStyles = this.styles ?? [];

		// Automatically inject reset styles into all child components
		const combinedStyles = [resetStyle, childStyles];

		// Prevent `TypeError` when child classes attempt to assign `static get styles` directly
		Object.defineProperty(this, "styles", {
			value: combinedStyles,
			writable: true,
			enumerable: true,
			configurable: true,
		});

		// Proceed with Lit's standard style compilation and registration
		super.finalize();
	}
}
