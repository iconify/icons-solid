import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/z/zaehn8bbv.css';
import '../../css/l/l1n50ub2w.css';
import '../../css/v/v3u_g3bms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="zaehn8bbv"/><path class="l1n50ub2w"/><path class="v3u_g3bms"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:the-graph-grt-bulk"} {...others} />);
}

export default Component;
