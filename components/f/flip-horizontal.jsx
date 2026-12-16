import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/r2kb4xb5w.css';
import '../../css/k/k1funvb_m.css';
import '../../css/q/q_b_2lj0x.css';
import '../../css/j/jkf-zp_tn.css';
import '../../css/d/d39f4v7eo.css';
import '../../css/d/dhqfdtbvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="r2kb4xb5w wm-shadow"/><path class="k1funvb_m wm-shadow"/><path class="q_b_2lj0x"/><path class="jkf-zp_tn"/><path class="d39f4v7eo"/><path class="dhqfdtbvh wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:flip-horizontal"} {...others} />);
}

export default Component;
