import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/z/z8sqnex6l.css';
import '../../css/v/vczdfcckg.css';
import '../../css/c/ctn08kbvx.css';
import '../../css/y/yb-d8kagl.css';
import '../../css/b/b5tustbtf.css';
import '../../css/l/luizremla.css';
import '../../css/d/d70bptbhb.css';
import '../../css/o/o9m8cvw_y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGMmjVeUEV" x1="9" x2="14" y1="7" y2="17.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="wm-k z8sqnex6l"/><path class="vczdfcckg wm-k"/><path class="ctn08kbvx wm-k"/><path class="wm-k yb-d8kagl"/><path fill="url(#SVGMmjVeUEV)" class="b5tustbtf wm-k"/><path class="luizremla wm-shine"/><path class="d70bptbhb wm-k"/><path class="o9m8cvw_y wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:face-mask"} {...others} />);
}

export default Component;
