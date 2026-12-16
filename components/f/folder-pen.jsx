import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/a/a5ydmdbzr.css';
import '../../css/v/vnkf268_k.css';
import '../../css/q/q5gtl8bjz.css';
import '../../css/j/jl6iz-bvp.css';
import '../../css/e/e2wnrbj2t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><radialGradient id="SVGNln6G5WB" cx="7.64" cy="7.8" r="23.37" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="a5ydmdbzr wm-shadow"/><path fill="url(#SVGNln6G5WB)" class="vnkf268_k wm-k"/><path class="q5gtl8bjz wm-shine"/><path class="jl6iz-bvp wm-s"/><path class="e2wnrbj2t wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-rangoli:folder-pen"} {...others} />);
}

export default Component;
