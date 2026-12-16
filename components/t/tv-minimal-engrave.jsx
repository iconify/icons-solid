import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zzamv-qqa.css';
import '../../css/x/x96k-accp.css';
import '../../css/j/jvf9r3_dq.css';
import '../../css/b/byjar2uyx.css';
import '../../css/w/wneoubc6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k zzamv-qqa"/><path class="wm-a x96k-accp"/><path class="jvf9r3_dq wm-shadow"/><path class="byjar2uyx wm-k"/><path class="wm-a wneoubc6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tv-minimal-engrave"} {...others} />);
}

export default Component;
