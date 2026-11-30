import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xjw-ab3vk.css';
import '../../css/m/mka31--hn.css';
import '../../css/p/pkt4bbcba.css';
import '../../css/b/bo8lijzbj.css';
import '../../css/q/q2-tthb-a.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xjw-ab3vk"/><path class="mka31--hn"/><path class="pkt4bbcba"/><path class="bo8lijzbj"/><path class="q2-tthb-a"/><path class="sxs-rfblv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pointer-off"} {...others} />);
}

export default Component;
