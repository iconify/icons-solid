import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nc72ohbfs.css';
import '../../css/i/ihxf82bnh.css';
import '../../css/y/yay9vfqpu.css';
import '../../css/p/p_6cfacgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nc72ohbfs"/><path class="ihxf82bnh"/><path class="yay9vfqpu"/><path class="p_6cfacgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-tick-outline"} {...others} />);
}

export default Component;
