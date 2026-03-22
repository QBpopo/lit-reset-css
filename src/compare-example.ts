import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

import "./reset-css.ts";
import "./not-reset-css.ts";

@customElement("compare-example")
export class CompareExample extends LitElement {
	static styles = css`
		div {
			display: flex;
			gap: 2rem;
			align-items: center;
			justify-content: center;
			width: 100dvw;
			height: 100dvh;
		}
	`;

	render() {
		return html`
			<div>
				<not-reset-css></not-reset-css>
				<reset-css></reset-css>
			</div>
		`;
	}
}
