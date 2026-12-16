import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/e/e4i72fbud.css';
import '../../css/a/a22d_t6di.css';
import '../../css/e/eef8ykqrn.css';
import '../../css/a/agt1vf93y.css';
import '../../css/n/nlfqqabuf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGJVk3Ybng" x1="9" x2="15" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGJVk3Ybng)" class="e4i72fbud"/><path class="a22d_t6di wm-a"/><path class="eef8ykqrn wm-shine"/><path class="agt1vf93y wm-shine"/><path class="nlfqqabuf wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:calendar-dates"} {...others} />);
}

export default Component;
