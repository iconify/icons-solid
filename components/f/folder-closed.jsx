import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/l/li33qbcvy.css';
import '../../css/y/ywslddpsv.css';
import '../../css/s/su2tcjbdj.css';
import '../../css/k/kbx14bc_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGaYIv2cTY" x1="9" x2="15" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGaYIv2cTY)" class="li33qbcvy"/><path class="wm-shine ywslddpsv"/><path class="su2tcjbdj wm-shine"/><path class="kbx14bc_h wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:folder-closed"} {...others} />);
}

export default Component;
