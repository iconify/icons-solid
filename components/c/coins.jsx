import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/x/x3k3pk2ox.css';
import '../../css/u/uh4z2jh6b.css';
import '../../css/q/q7zal6e4w.css';
import '../../css/m/m3j1iacvz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGJK8geckA" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="x3k3pk2ox"/></mask></defs><g mask="url(#SVGJK8geckA)"><path class="uh4z2jh6b"/></g><path class="q7zal6e4w"/><path class="m3j1iacvz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:coins"} {...others} />);
}

export default Component;
