import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o59qh1b3j.css';
import '../../css/y/yp86rinqc.css';
import '../../css/m/m74n0xbyh.css';
import '../../css/s/s6z2ckbza.css';
import '../../css/l/l_1arp7-v.css';
import '../../css/m/m6vr_obiv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="o59qh1b3j"/><path class="yp86rinqc"/><path class="m74n0xbyh"/></g><path class="s6z2ckbza"/><path class="l_1arp7-v"/><path class="m6vr_obiv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rocket-bulk"} {...others} />);
}

export default Component;
