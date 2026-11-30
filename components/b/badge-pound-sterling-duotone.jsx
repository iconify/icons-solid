import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8j4qgbdl.css';
import '../../css/p/pim7erfmu.css';
import '../../css/d/dzglhgbpk.css';
import '../../css/u/uimfufecn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n8j4qgbdl"/><path class="n8j4qgbdl"/><path class="pim7erfmu"/><path class="dzglhgbpk"/><path class="uimfufecn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:badge-pound-sterling-duotone"} {...others} />);
}

export default Component;
