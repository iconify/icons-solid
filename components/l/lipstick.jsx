import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/uy4_jwb1j.css';
import '../../css/t/tza_fyb4o.css';
import '../../css/c/cmm_kwn0z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGv7OuteEM" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="uy4_jwb1j"/></mask></defs><g mask="url(#SVGv7OuteEM)"><path class="tza_fyb4o"/></g><path class="cmm_kwn0z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lipstick"} {...others} />);
}

export default Component;
