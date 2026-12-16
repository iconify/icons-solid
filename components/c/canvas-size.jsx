import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jidgeobtp.css';
import '../../css/t/tooid_b9u.css';
import '../../css/s/s0s1d2b6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jidgeobtp"/><path class="tooid_b9u"/><path class="s0s1d2b6q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:canvas-size"} {...others} />);
}

export default Component;
