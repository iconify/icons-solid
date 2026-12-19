import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g9onm1doq.css';
import '../../css/w/wn1ykp_dn.css';
import '../../css/m/m473s_b2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g9onm1doq"/><path class="g9onm1doq"/><path class="wn1ykp_dn"/><path class="m473s_b2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-notification-bulk"} {...others} />);
}

export default Component;
