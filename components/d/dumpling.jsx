import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/n/n1j2f0b6f.css';
import '../../css/r/ry9sqlt7j.css';
import '../../css/s/skxciz70p.css';
import '../../css/x/xcpdaebqp.css';
import '../../css/n/ny8a8bcio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><radialGradient id="SVGJ2MYedFz" cx="8.5" cy="9.5" r="14" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="n1j2f0b6f wm-shadow"/><path fill="url(#SVGJ2MYedFz)" class="ry9sqlt7j wm-k"/><path class="skxciz70p wm-k"/><path class="wm-shine xcpdaebqp"/><path class="ny8a8bcio wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-rangoli:dumpling"} {...others} />);
}

export default Component;
