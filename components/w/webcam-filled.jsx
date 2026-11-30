import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/k/kdyp2obmd.css';
import '../../css/w/w8wmii22b.css';
import '../../css/v/vmk7neyay.css';
import '../../css/u/uadefenvd.css';
import '../../css/o/onqhcnh3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGSBxcWc2A" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kdyp2obmd"/></mask><g mask="url(#SVGSBxcWc2A)"><path class="w8wmii22b"/><path class="vmk7neyay"/></g><path class="uadefenvd"/><path class="onqhcnh3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:webcam-filled"} {...others} />);
}

export default Component;
