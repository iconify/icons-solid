import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/k/ka05t0bps.css';
import '../../css/r/rw_gpiy_h.css';
import '../../css/m/mx66r9q5s.css';
import '../../css/t/ts3f4uboj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><radialGradient id="SVGkpFRGOHv" cx="8.17" cy="18.83" r="15.81" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="ka05t0bps wm-shadow"/><path fill="url(#SVGkpFRGOHv)" class="rw_gpiy_h wm-k"/><path class="mx66r9q5s wm-deco"/><path class="ts3f4uboj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-rangoli:signal-zero"} {...others} />);
}

export default Component;
