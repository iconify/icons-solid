import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/t4yz1l7_g.css';
import '../../css/p/p0annkkat.css';
import '../../css/p/py5-zpbhm.css';
import '../../css/l/la5-7iben.css';
import '../../css/u/uchotmbrc.css';
import '../../css/r/rwj6vkb1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGlVMWxcTh" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="t4yz1l7_g"/></mask></defs><g mask="url(#SVGlVMWxcTh)"><path class="p0annkkat"/></g><g mask="url(#SVGlVMWxcTh)"><path class="py5-zpbhm"/></g><g mask="url(#SVGlVMWxcTh)"><path class="la5-7iben"/></g><g mask="url(#SVGlVMWxcTh)"><path class="uchotmbrc"/></g><path class="rwj6vkb1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-average"} {...others} />);
}

export default Component;
