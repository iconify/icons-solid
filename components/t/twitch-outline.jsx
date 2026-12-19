import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ourv2ubwp.css';
import '../../css/r/r9707db0l.css';
import '../../css/k/khs7s_r1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ourv2ubwp"/><path class="r9707db0l"/><path class="khs7s_r1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:twitch-outline"} {...others} />);
}

export default Component;
