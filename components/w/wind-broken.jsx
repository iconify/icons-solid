import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/c7ez4obfk.css';
import '../../css/q/q7a_i7_xr.css';
import '../../css/s/st53xmbwn.css';
import '../../css/d/dzijqza1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="c7ez4obfk"/><path class="q7a_i7_xr"/><path class="st53xmbwn"/><path class="dzijqza1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wind-broken"} {...others} />);
}

export default Component;
