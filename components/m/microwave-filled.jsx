import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xel1hybhc.css';
import '../../css/u/usyz5wb1e.css';
import '../../css/v/v7a6hn_ov.css';
import '../../css/h/htooc8ygo.css';
import '../../css/a/aapqfdb7s.css';
import '../../css/r/rk1k3cc1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG3sHF1c3o" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xel1hybhc"/><path class="usyz5wb1e"/></mask><g mask="url(#SVG3sHF1c3o)"><path class="v7a6hn_ov"/><path class="htooc8ygo"/></g><path class="aapqfdb7s"/><path class="rk1k3cc1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:microwave-filled"} {...others} />);
}

export default Component;
