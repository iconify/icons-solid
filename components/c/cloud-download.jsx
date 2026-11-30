import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/w/wn2-qacbi.css';
import '../../css/q/qfwje0z3c.css';
import '../../css/i/i9gvadnwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGpeUZT2bS" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="wn2-qacbi"/></mask></defs><g mask="url(#SVGpeUZT2bS)"><path class="qfwje0z3c"/></g><path class="i9gvadnwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-download"} {...others} />);
}

export default Component;
