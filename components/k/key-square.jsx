import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/h/hr_2kkb-g.css';
import '../../css/v/vbwxaj5ae.css';
import '../../css/t/ti9ja3eqe.css';
import '../../css/x/xgc6zdb_n.css';
import '../../css/r/r3n5semei.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGiH0jDdjq" x1="2" x2="22" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGiH0jDdjq)" class="hr_2kkb-g wm-k"/><path class="vbwxaj5ae wm-shine"/><path class="ti9ja3eqe wm-shine"/><path class="wm-shine xgc6zdb_n"/><path class="r3n5semei wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:key-square"} {...others} />);
}

export default Component;
