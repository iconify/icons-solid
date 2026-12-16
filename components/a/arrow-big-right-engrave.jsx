import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rd_j34bvo.css';
import '../../css/z/z9w5pfbdy.css';
import '../../css/r/ry7l5732u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="rd_j34bvo"/><path class="wm-shadow z9w5pfbdy"/><path class="ry7l5732u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-big-right-engrave"} {...others} />);
}

export default Component;
