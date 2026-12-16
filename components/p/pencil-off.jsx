import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/l/lpf4eibku.css';
import '../../css/h/hkuzoib9h.css';
import '../../css/p/p7shhrbbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><radialGradient id="SVGBvB6Lydo" cx="7.72" cy="6.78" r="24.18" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="lpf4eibku wm-shadow"/><path fill="url(#SVGBvB6Lydo)" class="hkuzoib9h wm-k"/><path class="p7shhrbbj wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-rangoli:pencil-off"} {...others} />);
}

export default Component;
