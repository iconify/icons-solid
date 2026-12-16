import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wjq8t67ek.css';
import '../../css/u/us133xbpv.css';
import '../../css/l/l4mc5vgnx.css';
import '../../css/o/oontxjbcq.css';
import '../../css/i/ioa_8rbib.css';
import '../../css/k/kxodv8b2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wjq8t67ek wm-shadow"/><path class="us133xbpv"/><path class="l4mc5vgnx"/><path class="oontxjbcq"/><path class="ioa_8rbib"/><path class="kxodv8b2z wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:watermelon"} {...others} />);
}

export default Component;
