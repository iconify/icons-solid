import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/kd_i_hg1d.css';
import '../../css/c/cyyyxmbyw.css';
import '../../css/u/u85n87k1s.css';
import '../../css/c/ceyxabe4i.css';
import '../../css/q/q6btexull.css';
import '../../css/n/nky6mcbix.css';
import '../../css/t/tz9hf013g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="kd_i_hg1d wm-shadow"/><path class="cyyyxmbyw"/><path class="u85n87k1s wm-a"/><path class="ceyxabe4i wm-a"/><path class="q6btexull wm-shine"/><path class="nky6mcbix"/><path class="tz9hf013g wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:wreath"} {...others} />);
}

export default Component;
