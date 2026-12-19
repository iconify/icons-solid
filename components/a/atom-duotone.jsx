import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r9cjmwpnb.css';
import '../../css/n/n-n-p6b7h.css';
import '../../css/w/we6_fmb8b.css';
import '../../css/a/ag8b-cw7v.css';
import '../../css/t/toycw5bdf.css';
import '../../css/x/xh_05fbni.css';
import '../../css/m/mb2g1pauv.css';
import '../../css/x/x4cifiayq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r9cjmwpnb"/><path class="n-n-p6b7h"/><path class="we6_fmb8b"/><path class="ag8b-cw7v"/></g><path class="toycw5bdf"/><path class="xh_05fbni"/><path class="mb2g1pauv"/><path class="x4cifiayq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:atom-duotone"} {...others} />);
}

export default Component;
