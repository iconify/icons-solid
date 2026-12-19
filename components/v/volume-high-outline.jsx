import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xuefgrbqu.css';
import '../../css/i/ijt2sfnip.css';
import '../../css/a/armlwsbhk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xuefgrbqu"/><path class="ijt2sfnip"/><path class="armlwsbhk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-high-outline"} {...others} />);
}

export default Component;
