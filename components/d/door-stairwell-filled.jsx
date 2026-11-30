import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/en6ublbph.css';
import '../../css/r/ro_5l22_n.css';
import '../../css/w/w2ecyibid.css';
import '../../css/v/vspch8ivy.css';
import '../../css/v/vl1e3obhy.css';
import '../../css/m/mbp_w6jfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGSlPvXbdt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="en6ublbph"/><path class="ro_5l22_n"/><path class="w2ecyibid"/></mask><g mask="url(#SVGSlPvXbdt)"><path class="vspch8ivy"/></g><path class="vl1e3obhy"/><path class="mbp_w6jfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-stairwell-filled"} {...others} />);
}

export default Component;
