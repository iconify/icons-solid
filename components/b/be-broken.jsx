import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w4vyqp1gg.css';
import '../../css/x/x-k3rwb9z.css';
import '../../css/s/sgn2nkbpc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="w4vyqp1gg"/><path class="x-k3rwb9z"/><path class="sgn2nkbpc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:be-broken"} {...others} />);
}

export default Component;
