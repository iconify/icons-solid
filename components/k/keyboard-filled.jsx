import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hr6c827oc.css';
import '../../css/y/yc8qo8o1u.css';
import '../../css/m/mp8niwsyl.css';
import '../../css/c/clvdnoaat.css';
import '../../css/s/sktdlhb-k.css';
import '../../css/m/ms4l2cz3c.css';
import '../../css/p/pwkfbebhy.css';
import '../../css/k/kyb-oew-b.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG8oTrZbYc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hr6c827oc"/><path class="yc8qo8o1u"/><path class="mp8niwsyl"/><path class="clvdnoaat"/><path class="sktdlhb-k"/><path class="ms4l2cz3c"/><path class="pwkfbebhy"/><path class="kyb-oew-b"/></mask><g mask="url(#SVG8oTrZbYc)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:keyboard-filled"} {...others} />);
}

export default Component;
