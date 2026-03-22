import { LitElement } from "lit";
import { customElement } from "lit/decorators.js";

import { sharedCss, sharedHtml } from "./utils.ts";

@customElement("not-reset-css")
export class NotResetCss extends LitElement {
	static styles = sharedCss;

	render() {
		return sharedHtml;
	}
}
