import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o1w6g_0wp.css';
import '../../css/a/a-r11cc1n.css';
import '../../css/z/z7-290bpq.css';
import '../../css/h/hy_7s5rsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="o1w6g_0wp"/><path class="a-r11cc1n"/><path class="z7-290bpq"/><path class="hy_7s5rsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stellar-xlm-outline"} {...others} />);
}

export default Component;
