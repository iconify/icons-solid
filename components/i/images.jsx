import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/u-x-12her.css';
import '../../css/p/pa42_n8nw.css';
import '../../css/h/h-pd-5hax.css';
import '../../css/i/ifyyg9m5x.css';
import '../../css/p/pmmvezb_d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG2XyyebPm" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="u-x-12her"/></mask></defs><g mask="url(#SVG2XyyebPm)"><path class="pa42_n8nw"/></g><path class="h-pd-5hax"/><path class="ifyyg9m5x"/><path class="pmmvezb_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:images"} {...others} />);
}

export default Component;
