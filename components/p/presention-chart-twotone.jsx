import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pi6zvub-j.css';
import '../../css/p/pvep1hbek.css';
import '../../css/v/vvrus_ehl.css';
import '../../css/h/hh76fcbgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="pi6zvub-j"/><path class="pvep1hbek"/><path class="vvrus_ehl"/><path class="hh76fcbgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:presention-chart-twotone"} {...others} />);
}

export default Component;
