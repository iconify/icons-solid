import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/cyralxu1o.css';
import '../../css/w/wjf3i_fbr.css';
import '../../css/l/l0dj_lqyc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="cyralxu1o"/><path class="wjf3i_fbr"/><path class="l0dj_lqyc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:award"} {...others} />);
}

export default Component;
