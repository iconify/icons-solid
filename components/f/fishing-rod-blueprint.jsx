import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/f/fplfcdstq.css';
import '../../css/v/v-aexv8ei.css';
import '../../css/s/sks7cbbpr.css';
import '../../css/s/s45ilebzj.css';
import '../../css/y/y_n15ypis.css';
import '../../css/x/xoq8o7b_q.css';
import '../../css/h/h91k5sbmz.css';
import '../../css/h/hy14foc2r.css';
import '../../css/q/qe-xu_jaf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="fplfcdstq wm-deco"/><path class="v-aexv8ei wm-k"/><path class="sks7cbbpr wm-k"/><circle class="s45ilebzj wm-k"/><path class="wm-k y_n15ypis"/><path class="wm-a xoq8o7b_q"/><ellipse class="h91k5sbmz wm-a"/><path class="hy14foc2r wm-a"/><path class="qe-xu_jaf wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:fishing-rod-blueprint"} {...others} />);
}

export default Component;
