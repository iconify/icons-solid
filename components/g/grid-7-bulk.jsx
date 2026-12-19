import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lyhe2jbfr.css';
import '../../css/m/mh8g7abxm.css';
import '../../css/p/ppvziabfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lyhe2jbfr"/><path class="mh8g7abxm"/><path class="ppvziabfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-7-bulk"} {...others} />);
}

export default Component;
