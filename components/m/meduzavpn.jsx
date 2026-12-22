import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vtm2bcptt.css';
import '../../css/a/a2l76pbra.css';
import '../../css/c/c4rs_mbtk.css';
import '../../css/h/hlizqvb_m.css';
import '../../css/v/vlu37zbst.css';
import '../../css/m/mbzynlb2d.css';

const viewBox = {"width":512,"height":512};
const content = `<linearGradient id="SVGc7y1vbwM" x1="438.7" x2="26.9" y1="82.5" y2="105.2" gradientUnits="userSpaceOnUse"><stop offset="0" class="vtm2bcptt"/><stop offset="1" class="a2l76pbra"/></linearGradient><path fill="url(#SVGc7y1vbwM)" class="c4rs_mbtk"/><linearGradient id="SVGV25Alemk" x1="506.2" x2="396.3" y1="82.5" y2="88.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="vtm2bcptt"/><stop offset="1" class="a2l76pbra"/></linearGradient><path fill="url(#SVGV25Alemk)" class="hlizqvb_m"/><linearGradient id="SVGbD30oeNT" x1="275" x2="213.2" y2="3.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="vtm2bcptt"/><stop offset="1" class="a2l76pbra"/></linearGradient><path fill="url(#SVGbD30oeNT)" class="vlu37zbst"/><linearGradient id="SVGl9kAXqXA" x1="61.2" x2="-.6" y1="447.5" y2="450.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="vtm2bcptt"/><stop offset="1" class="a2l76pbra"/></linearGradient><path fill="url(#SVGl9kAXqXA)" class="mbzynlb2d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:meduzavpn"} {...others} />);
}

export default Component;
