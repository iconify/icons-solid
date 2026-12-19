import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wxqg_ifds.css';
import '../../css/e/ep7guybvk.css';
import '../../css/e/e9z9d8bab.css';
import '../../css/v/vvtu-o72x.css';
import '../../css/h/hcqrh_byo.css';
import '../../css/s/sxj85o_dc.css';
import '../../css/y/yirxaabex.css';
import '../../css/v/vqqjwlbvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wxqg_ifds"/><path class="ep7guybvk"/><path class="e9z9d8bab"/><path class="vvtu-o72x"/><path class="hcqrh_byo"/><path class="sxj85o_dc"/><path class="yirxaabex"/><path class="vqqjwlbvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driver-refresh-twotone"} {...others} />);
}

export default Component;
