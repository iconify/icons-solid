import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/b/bprb5_bzq.css';
import '../../css/d/dendcoyku.css';
import '../../css/t/t94-ltp5t.css';
import '../../css/t/tp1_judrd.css';
import '../../css/w/wfdt-d5_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGqijkqdqQ" x1="9" x2="15" y1="5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGqijkqdqQ)" class="bprb5_bzq"/><path class="dendcoyku wm-a"/><path class="t94-ltp5t wm-shine"/><path class="tp1_judrd wm-shine"/><path class="wfdt-d5_a wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:iron"} {...others} />);
}

export default Component;
