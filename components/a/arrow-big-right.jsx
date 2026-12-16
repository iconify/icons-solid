import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/r/r4tmoccxr.css';
import '../../css/x/xa3tk0b3r.css';
import '../../css/f/fndbs0bvi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><radialGradient id="SVGwLYCRd9N" cx="7.78" cy="6.46" r="25.52" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="r4tmoccxr wm-shadow"/><path fill="url(#SVGwLYCRd9N)" class="wm-k xa3tk0b3r"/><path class="fndbs0bvi wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-rangoli:arrow-big-right"} {...others} />);
}

export default Component;
