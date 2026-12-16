import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/p/pvcq_wbnk.css';
import '../../css/o/or6sjwbuq.css';
import '../../css/s/seyjr3r0q.css';
import '../../css/i/it1gcgb4s.css';
import '../../css/i/i0zcnebnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGsl799cDN" x1="1.52" x2="21.49" y1="1.51" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGsl799cDN)" class="pvcq_wbnk wm-k"/><path class="or6sjwbuq wm-a"/><path stroke="url(#SVGsl799cDN)" class="seyjr3r0q wm-s"/><path class="it1gcgb4s wm-shine"/><path class="i0zcnebnq wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:shopping-cart-x"} {...others} />);
}

export default Component;
