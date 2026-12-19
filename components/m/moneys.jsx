import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/ten8y4brz.css';
import '../../css/r/rz2m8cckv.css';
import '../../css/f/f00bjibwu.css';
import '../../css/d/dn30i4fxf.css';
import '../../css/v/vourqcczb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ten8y4brz"/><path class="rz2m8cckv"/><path class="f00bjibwu"/><path class="dn30i4fxf"/><path class="vourqcczb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:moneys"} {...others} />);
}

export default Component;
