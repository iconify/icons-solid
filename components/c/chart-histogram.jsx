import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/c1-1s0e_q.css';
import '../../css/t/tl6p44bxu.css';
import '../../css/j/jycbwocfr.css';
import '../../css/v/v7h21db3z.css';
import '../../css/s/sl4_85s6k.css';
import '../../css/u/u03adetqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="c1-1s0e_q wm-shadow"/><path class="tl6p44bxu"/><path class="jycbwocfr"/><path class="v7h21db3z"/><path class="sl4_85s6k"/><path class="u03adetqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:chart-histogram"} {...others} />);
}

export default Component;
