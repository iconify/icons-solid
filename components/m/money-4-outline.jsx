import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4wlcoikb.css';
import '../../css/j/j55plsb8f.css';
import '../../css/y/ygr5rxbpz.css';
import '../../css/c/cgq4fbcmj.css';
import '../../css/e/e36ulic3h.css';
import '../../css/w/wuwo1ccrq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m4wlcoikb"/><path class="j55plsb8f"/><path class="ygr5rxbpz"/><path class="cgq4fbcmj"/><path class="e36ulic3h"/><path class="wuwo1ccrq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-4-outline"} {...others} />);
}

export default Component;
