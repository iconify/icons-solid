import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/ay0cowbjk.css';
import '../../css/o/owfyed2sb.css';
import '../../css/p/pdjkvzb_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ay0cowbjk"/><path class="owfyed2sb"/><path class="pdjkvzb_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-notification-twotone"} {...others} />);
}

export default Component;
