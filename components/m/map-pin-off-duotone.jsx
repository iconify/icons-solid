import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ub_xj_1oc.css';
import '../../css/x/x2fjf5bej.css';
import '../../css/m/mw_j2glck.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/f/ffa2gdbkh.css';
import '../../css/i/if7ik_bjn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ub_xj_1oc"/><path class="x2fjf5bej"/><path class="mw_j2glck"/><path class="sxs-rfblv"/><path class="ffa2gdbkh"/><path class="if7ik_bjn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-off-duotone"} {...others} />);
}

export default Component;
