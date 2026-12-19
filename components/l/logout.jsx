import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/idn0l-hmi.css';
import '../../css/h/hs5bzzs6p.css';
import '../../css/c/csdvbdcru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="idn0l-hmi"/><path class="hs5bzzs6p"/><path class="csdvbdcru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:logout"} {...others} />);
}

export default Component;
