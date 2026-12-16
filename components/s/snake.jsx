import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/o/ovq5jn3sn.css';
import '../../css/q/qwukk6bsk.css';
import '../../css/t/t08cjtbwz.css';
import '../../css/x/xn-hjengw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGXHklweCW" x1="8.25" x2="14.25" y1="1.45" y2="21.25" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGXHklweCW)" class="ovq5jn3sn"/><path class="qwukk6bsk wm-shine"/><path class="t08cjtbwz wm-shine"/><path class="wm-shine xn-hjengw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:snake"} {...others} />);
}

export default Component;
