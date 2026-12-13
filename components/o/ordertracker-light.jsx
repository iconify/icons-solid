import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ngarl2gxn.css';
import '../../css/d/d9xofgbti.css';
import '../../css/p/pckh0yx4k.css';
import '../../css/k/kpglowbjm.css';
import '../../css/x/xm1rsrw6e.css';
import '../../css/t/ts8x7g_fe.css';

const viewBox = {"width":135,"height":27};
const content = `<g class="ngarl2gxn"><path id="SVGng7Bwudo" class="d9xofgbti"/><path class="pckh0yx4k"/><use href="#SVGng7Bwudo"/><path class="kpglowbjm"/><use x="54.1" href="#SVGng7Bwudo"/><path class="xm1rsrw6e"/><use x="113.1" href="#SVGng7Bwudo"/><path class="ts8x7g_fe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:ordertracker-light"} {...others} />);
}

export default Component;
