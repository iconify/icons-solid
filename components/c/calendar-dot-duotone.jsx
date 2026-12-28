import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k_xr58bwc.css';
import '../../css/p/p3poopb-f.css';
import '../../css/v/vr29_zb-u.css';
import '../../css/o/oqdy_ubyq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="k_xr58bwc"/><path class="p3poopb-f"/><path class="vr29_zb-u"/><path class="oqdy_ubyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:calendar-dot-duotone"} {...others} />);
}

export default Component;
