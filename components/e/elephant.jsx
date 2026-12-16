import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/l/lmnaq6xwx.css';
import '../../css/b/byx6tsb0e.css';
import '../../css/w/w_sy0n56b.css';
import '../../css/o/okhlygbzl.css';
import '../../css/l/ltwt50b2k.css';
import '../../css/h/hki17c2mh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGawjMtbaq" x1="9.24" x2="15.24" y1="4" y2="21.04" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGawjMtbaq)" class="lmnaq6xwx"/><path class="byx6tsb0e wm-shine"/><path class="w_sy0n56b wm-shine"/><path class="okhlygbzl wm-shine"/><path class="ltwt50b2k wm-shine"/><path class="hki17c2mh wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:elephant"} {...others} />);
}

export default Component;
