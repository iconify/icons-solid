import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nlrebvbpd.css';
import '../../css/c/cm-bo6hlv.css';
import '../../css/o/oiz56qbex.css';
import '../../css/v/vh846bbpd.css';
import '../../css/z/zistk-b0s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGp3Uxseii" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nlrebvbpd"/><path class="cm-bo6hlv"/><path class="oiz56qbex"/></mask><g mask="url(#SVGp3Uxseii)"><path class="vh846bbpd"/><path class="zistk-b0s"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:message-square-diff-filled"} {...others} />);
}

export default Component;
