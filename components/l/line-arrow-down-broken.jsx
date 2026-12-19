import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fz24rgb_m.css';
import '../../css/s/s6lt3tbyo.css';
import '../../css/t/t3k5yxbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="fz24rgb_m"/><path class="s6lt3tbyo"/><path class="t3k5yxbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:line-arrow-down-broken"} {...others} />);
}

export default Component;
