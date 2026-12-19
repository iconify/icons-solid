import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n73l-rvnc.css';
import '../../css/c/cppzpl_yp.css';
import '../../css/m/m8v0rlbck.css';
import '../../css/y/ydp5nccpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n73l-rvnc"/><path class="cppzpl_yp"/><path class="m8v0rlbck"/><path class="ydp5nccpx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:check-outline"} {...others} />);
}

export default Component;
