import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/h0ealhbnv.css';
import '../../css/k/krisz76mj.css';
import '../../css/d/drzjarbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="h0ealhbnv"/><path class="krisz76mj"/><path class="drzjarbpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:javascript-broken"} {...others} />);
}

export default Component;
