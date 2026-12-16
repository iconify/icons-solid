import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/k/knaqg3g_m.css';
import '../../css/c/c44d9acve.css';
import '../../css/s/sz2_x4f1m.css';
import '../../css/d/d30_rj4ki.css';
import '../../css/g/gkn7mw94u.css';
import '../../css/l/lkqupabhw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVG7oIkc70U" x1="9" x2="15" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG7oIkc70U)" class="knaqg3g_m"/><path class="c44d9acve wm-shine"/><path class="sz2_x4f1m wm-shine"/><path class="d30_rj4ki wm-shine"/><path class="gkn7mw94u wm-shine"/><path class="lkqupabhw wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:square-play"} {...others} />);
}

export default Component;
