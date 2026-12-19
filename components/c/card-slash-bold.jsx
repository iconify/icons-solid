import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n0_1ntoxx.css';
import '../../css/h/h_jg1kbsq.css';
import '../../css/q/qt7lx3nlg.css';
import '../../css/q/q-l93-bwv.css';
import '../../css/r/rjicm1_kh.css';
import '../../css/f/fd151tbvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n0_1ntoxx"/><path class="h_jg1kbsq"/><path class="qt7lx3nlg"/><path class="q-l93-bwv"/><path class="rjicm1_kh"/><path class="fd151tbvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-slash-bold"} {...others} />);
}

export default Component;
