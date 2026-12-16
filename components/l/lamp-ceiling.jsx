import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vza3-1b8z.css';
import '../../css/k/kuirpbcjc.css';
import '../../css/r/r1dygqp3g.css';
import '../../css/j/j5fg5fbco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="vza3-1b8z wm-shadow"/><path class="kuirpbcjc"/><path class="r1dygqp3g"/><path class="j5fg5fbco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:lamp-ceiling"} {...others} />);
}

export default Component;
