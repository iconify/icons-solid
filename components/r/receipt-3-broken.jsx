import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/u1j1robpz.css';
import '../../css/h/hy7gy_b-v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="u1j1robpz"/><path class="hy7gy_b-v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-3-broken"} {...others} />);
}

export default Component;
