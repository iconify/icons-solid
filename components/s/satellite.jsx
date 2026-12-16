import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u0qa14b2r.css';
import '../../css/y/ylv42s_xk.css';
import '../../css/a/akdky2a5d.css';
import '../../css/q/q8a2gxbwb.css';
import '../../css/s/saaqdabje.css';
import '../../css/d/d8cj08b7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="u0qa14b2r"/><path class="wm-shine ylv42s_xk"/><path class="akdky2a5d wm-k"/><path class="q8a2gxbwb wm-a"/><path class="saaqdabje wm-s"/><path class="d8cj08b7n wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:satellite"} {...others} />);
}

export default Component;
