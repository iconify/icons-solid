import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fdfttbm9b.css';
import '../../css/y/yw-sn55so.css';
import '../../css/m/mgddn7bho.css';
import '../../css/s/s_uw488dz.css';

const viewBox = {"width":128,"height":128};
const content = `<defs><linearGradient id="SVGOIoHG4KX" x1="64" x2="64" y1="0" y2="128" gradientUnits="userSpaceOnUse"><stop offset="0" class="fdfttbm9b"/><stop offset="1" class="yw-sn55so"/></linearGradient></defs><path fill="url(#SVGOIoHG4KX)" class="mgddn7bho"/><path class="s_uw488dz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:mastodon"} {...others} />);
}

export default Component;
