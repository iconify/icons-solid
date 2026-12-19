import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vfoqdmy_k.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pt80wpdns.css';
import '../../css/d/dwos_jbqr.css';
import '../../css/u/utccg_bur.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="vfoqdmy_k"/><g class="n52mgrb1s"><path class="pt80wpdns"/><path class="dwos_jbqr"/><path class="utccg_bur"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-play-twotone"} {...others} />);
}

export default Component;
