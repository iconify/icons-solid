import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z6k61kboe.css';
import '../../css/w/wmxk_54kp.css';
import '../../css/t/t_sqkzbav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z6k61kboe"/><path class="wmxk_54kp"/><path class="t_sqkzbav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path-outline"} {...others} />);
}

export default Component;
