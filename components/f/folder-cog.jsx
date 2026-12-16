import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/m/mj1zjicac.css';
import '../../css/t/tmz6tzscl.css';
import '../../css/q/q5gtl8bjz.css';
import '../../css/u/ucko4d1rn.css';
import '../../css/y/ygh0ay2zq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><radialGradient id="SVGNln6G5WB" cx="7.64" cy="7.8" r="23.37" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="mj1zjicac wm-shadow"/><path fill="url(#SVGNln6G5WB)" class="tmz6tzscl wm-k"/><path class="q5gtl8bjz wm-shine"/><path class="ucko4d1rn wm-s"/><path class="wm-s ygh0ay2zq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-rangoli:folder-cog"} {...others} />);
}

export default Component;
