import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xsyq4rb9b.css';
import '../../css/z/z351d-buf.css';
import '../../css/a/azl22vbap.css';
import '../../css/t/tigcffbmq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="xsyq4rb9b"/><path class="z351d-buf"/><path class="azl22vbap"/><path class="tigcffbmq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-notification-broken"} {...others} />);
}

export default Component;
