import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x9s2bo-fn.css';
import '../../css/y/ynz31ibwm.css';
import '../../css/v/v3u_g3bms.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x9s2bo-fn"/><path class="ynz31ibwm"/><path class="v3u_g3bms"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:the-graph-grt-outline"} {...others} />);
}

export default Component;
