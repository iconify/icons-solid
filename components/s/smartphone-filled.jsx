import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/o9t6-lbwf.css';
import '../../css/m/mpo0wcbat.css';
import '../../css/x/x8xyidb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGqVb0LdnX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="o9t6-lbwf"/></mask><g mask="url(#SVGqVb0LdnX)"><path class="mpo0wcbat"/><path class="x8xyidb1n"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:smartphone-filled"} {...others} />);
}

export default Component;
