import { css, html } from "lit";

export const sharedCss = css`
div {
	display: flex;
	flex-direction: column;
	gap: 0.5rem;
	
	> div {
		width: fit-content;
		outline: 1px solid #000;
		background-color: #333;
		
		> * {
			width: fit-content;
			background-color: #eee;
		}
	}
}
`;

export const sharedHtml = html`
<div>
	<div><h1>h1</h1></div>
	<div><h2>h2</h2></div>
	<div><h3>h3</h3></div>
	<div><h4>h4</h4></div>
	<div><h5>h5</h5></div>
	<div><h6>h6</h6></div>
	<div><p>p</p></div>
	<div><ol>ol</ol></div>
	<div><ul>ul</ul></div>
	<div><blockquote>blockquote</blockquote></div>
</div>
`;
