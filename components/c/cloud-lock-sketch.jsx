import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fj-gu5cly.css';
import '../../css/z/zmg1q4l_k.css';
import '../../css/w/wh-cdz58v.css';
import '../../css/a/aebbnvbhz.css';
import '../../css/e/e_fxzr39r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="fj-gu5cly"/><path class="wm-k zmg1q4l_k"/><path class="wh-cdz58v wm-k"/><path class="aebbnvbhz wm-a"/><path class="e_fxzr39r wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cloud-lock-sketch"} {...others} />);
}

export default Component;
