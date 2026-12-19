import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t2d9j4nse.css';
import '../../css/w/we_cc5brk.css';
import '../../css/w/wc-mkpb2s.css';
import '../../css/e/e30xllb_d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="t2d9j4nse"/><path class="we_cc5brk"/><path class="wc-mkpb2s"/><path class="e30xllb_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-notif-broken"} {...others} />);
}

export default Component;
