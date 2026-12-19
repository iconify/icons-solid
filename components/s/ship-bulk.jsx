import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hz5q5hjkc.css';
import '../../css/h/hyey7hbcb.css';
import '../../css/o/ou8_i9boj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hz5q5hjkc"/><path class="hyey7hbcb"/><path class="ou8_i9boj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ship-bulk"} {...others} />);
}

export default Component;
