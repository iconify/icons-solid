import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qxi2fibfn.css';
import '../../css/k/kbd_h8bfk.css';
import '../../css/l/l4ll90bxs.css';
import '../../css/t/tw63fvbkj.css';
import '../../css/z/z6fv01byo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qxi2fibfn wm-k"/><path class="kbd_h8bfk wm-a"/><path class="l4ll90bxs wm-shadow"/><path class="tw63fvbkj wm-k"/><path class="wm-a z6fv01byo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:violin-engrave"} {...others} />);
}

export default Component;
