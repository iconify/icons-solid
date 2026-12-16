import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/e/enoyt9zfk.css';
import '../../css/r/r2_fxgbgy.css';
import '../../css/u/u7g6jbc3g.css';
import '../../css/j/jy7fz7f5n.css';
import '../../css/w/wlx7stbew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVGJiScbW" x1="9" x2="15" y1="2.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGVGJiScbW)" class="enoyt9zfk"/><path class="r2_fxgbgy wm-a"/><path class="u7g6jbc3g wm-shine"/><path class="jy7fz7f5n wm-shine"/><path class="wlx7stbew wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:chart-bubble"} {...others} />);
}

export default Component;
