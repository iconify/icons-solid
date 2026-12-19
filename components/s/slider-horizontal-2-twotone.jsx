import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/moa-qlytm.css';
import '../../css/u/u0e1-vdfg.css';
import '../../css/r/rd_7s2bmd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="moa-qlytm"/><path class="u0e1-vdfg"/><path class="rd_7s2bmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-horizontal-2-twotone"} {...others} />);
}

export default Component;
