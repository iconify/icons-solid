import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pjhj7rb0v.css';
import '../../css/e/erb8o1b_l.css';
import '../../css/x/xh3omoblk.css';
import '../../css/n/ng24iabuf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="pjhj7rb0v"/><path class="erb8o1b_l"/><path class="xh3omoblk"/><path class="ng24iabuf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:chart-bar-horizontal"} {...others} />);
}

export default Component;
