import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/j/jl2tn1bar.css';
import '../../css/t/t1mbsacgb.css';
import '../../css/t/t2_g_mbun.css';
import '../../css/o/okql45bai.css';
import '../../css/m/mqrg69cav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="a_3o88bxn"/><path class="jl2tn1bar"/><path class="t1mbsacgb"/><path class="t2_g_mbun"/><path class="okql45bai"/><path class="mqrg69cav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-2-twotone"} {...others} />);
}

export default Component;
