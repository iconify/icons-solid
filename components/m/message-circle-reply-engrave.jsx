import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/be5r87b1k.css';
import '../../css/x/x3-9faclu.css';
import '../../css/w/wxwl6_qzl.css';
import '../../css/x/x5ac3bb4h.css';
import '../../css/y/ysotgibkr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="be5r87b1k wm-k"/><path class="wm-shadow x3-9faclu"/><path class="wm-k wxwl6_qzl"/><path class="wm-a x5ac3bb4h"/><path class="wm-a ysotgibkr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-circle-reply-engrave"} {...others} />);
}

export default Component;
