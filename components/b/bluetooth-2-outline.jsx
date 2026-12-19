import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m1vo5bb-o.css';
import '../../css/q/qodxaibrd.css';
import '../../css/v/vdnh9ko6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m1vo5bb-o"/><path class="qodxaibrd"/><path class="vdnh9ko6y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bluetooth-2-outline"} {...others} />);
}

export default Component;
