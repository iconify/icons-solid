import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v2dfzwbba.css';
import '../../css/h/hj_f73t7q.css';
import '../../css/c/ctqfphdch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v2dfzwbba wm-k"/><path class="hj_f73t7q wm-k"/><path class="ctqfphdch wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:whale"} {...others} />);
}

export default Component;
