import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1gvnkeuc.css';
import '../../css/p/ps2dz-bpf.css';
import '../../css/y/yhxvt_bwq.css';
import '../../css/j/julaw9mbl.css';
import '../../css/j/j-7fnouzd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q1gvnkeuc"/><path class="ps2dz-bpf"/><path class="yhxvt_bwq"/><path class="julaw9mbl"/><path class="j-7fnouzd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-remove-twotone"} {...others} />);
}

export default Component;
