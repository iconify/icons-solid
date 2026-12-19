import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/leizxlbll.css';
import '../../css/r/riyb3jbgs.css';
import '../../css/p/p5_fhmn-u.css';
import '../../css/u/u0w44ud_q.css';
import '../../css/k/k_1-i3kzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="leizxlbll"/><path class="riyb3jbgs"/><path class="p5_fhmn-u"/><path class="u0w44ud_q"/><path class="k_1-i3kzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-cross-2"} {...others} />);
}

export default Component;
