import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/r4_1_4dut.css';
import '../../css/s/s625zab_u.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hb469d-7y.css';
import '../../css/s/sp0wl-b6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="r4_1_4dut"/><path class="s625zab_u"/><g class="n52mgrb1s"><path class="hb469d-7y"/><path class="sp0wl-b6v"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stellar-xlm-twotone"} {...others} />);
}

export default Component;
