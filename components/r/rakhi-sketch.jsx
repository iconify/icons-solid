import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yd6rsn8qr.css';
import '../../css/m/mubzf072w.css';
import '../../css/w/wl4gvdauo.css';
import '../../css/p/py731elns.css';
import '../../css/g/g33a4ls5v.css';
import '../../css/w/w5mvvbb_y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k yd6rsn8qr"/><path class="mubzf072w wm-k"/><path class="wl4gvdauo wm-k"/><path class="py731elns wm-k"/><path class="g33a4ls5v wm-k"/><path class="w5mvvbb_y wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rakhi-sketch"} {...others} />);
}

export default Component;
