import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/a57-kmzoy.css';
import '../../css/m/mpo0wcbat.css';
import '../../css/x/x8xyidb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGUhnDKe1S" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="a57-kmzoy"/></mask><g mask="url(#SVGUhnDKe1S)"><path class="mpo0wcbat"/><path class="x8xyidb1n"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phone-charging-filled"} {...others} />);
}

export default Component;
