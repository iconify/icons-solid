import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rkken_pys.css';
import '../../css/w/wfq3ucb6k.css';
import '../../css/z/zkh-5gb1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="rkken_pys"/><path class="wfq3ucb6k"/><path class="zkh-5gb1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:javascript-twotone"} {...others} />);
}

export default Component;
