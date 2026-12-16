import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/knuhg2h6m.css';
import '../../css/p/p6ghkcbht.css';
import '../../css/n/nq-poeikw.css';
import '../../css/p/p1odixbbr.css';
import '../../css/w/wbitahbof.css';
import '../../css/y/y89590byp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="knuhg2h6m wm-shadow"/><path class="p6ghkcbht"/><path class="nq-poeikw"/><path class="p1odixbbr"/><path class="wbitahbof"/><path class="y89590byp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:cake-slice"} {...others} />);
}

export default Component;
