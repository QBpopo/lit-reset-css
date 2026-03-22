import { LitElement } from "./lib.ts";
import { customElement } from "lit/decorators.js";

import { sharedCss, sharedHtml } from "./utils.ts";

@customElement("reset-css")
export class ResetCss extends LitElement {
	static styles = sharedCss;

	render() {
		return sharedHtml;
	}
}
