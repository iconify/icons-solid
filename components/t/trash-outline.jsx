import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_l_minsn.css';
import '../../css/b/bb78nkbrb.css';
import '../../css/s/shlnr1b3d.css';
import '../../css/k/kp3fvhbvq.css';
import '../../css/m/mklxx5boy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h_l_minsn"/><path class="bb78nkbrb"/><path class="shlnr1b3d"/><path class="kp3fvhbvq"/><path class="mklxx5boy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trash-outline"} {...others} />);
}

export default Component;
