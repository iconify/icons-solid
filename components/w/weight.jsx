import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/m/mw8zpg0_x.css';
import '../../css/t/t-zfqpo9s.css';
import '../../css/x/xemo3tb7n.css';
import '../../css/h/hivxk-l4g.css';
import '../../css/n/nputal6gj.css';
import '../../css/j/jd4l_r-sn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><radialGradient id="SVGOy5gghxG" cx="8.5" cy="8.5" r="15" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="mw8zpg0_x wm-shadow"/><path stroke="url(#SVGOy5gghxG)" class="t-zfqpo9s wm-a"/><path fill="url(#SVGOy5gghxG)" class="wm-k xemo3tb7n"/><path class="hivxk-l4g wm-k"/><path class="nputal6gj wm-shine"/><path class="jd4l_r-sn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-rangoli:weight"} {...others} />);
}

export default Component;
