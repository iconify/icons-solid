import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hurp7bcen.css';
import '../../css/c/cjwqaibhg.css';
import '../../css/i/iiofp8bhq.css';
import '../../css/x/x6l1-9bng.css';
import '../../css/k/kbmd3gbvk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hurp7bcen"/><path class="cjwqaibhg"/><path class="iiofp8bhq"/><path class="x6l1-9bng"/><path class="kbmd3gbvk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polyswarm-nct-broken"} {...others} />);
}

export default Component;
