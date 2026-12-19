import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/uu17dac9b.css';
import '../../css/h/h0cbdlbtn.css';
import '../../css/k/k-dfvpuzz.css';
import '../../css/t/t4j7y8bop.css';
import '../../css/w/wauipmbrd.css';
import '../../css/k/k1vh_cc6f.css';
import '../../css/t/tfsscwbyb.css';
import '../../css/h/h8pi59btl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="uu17dac9b"/><path class="h0cbdlbtn"/><path class="k-dfvpuzz"/><path class="t4j7y8bop"/></g><path class="wauipmbrd"/><path class="k1vh_cc6f"/><path class="tfsscwbyb"/><path class="h8pi59btl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-book-duotone"} {...others} />);
}

export default Component;
