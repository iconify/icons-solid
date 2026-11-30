import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/ttrxdubnd.css';
import '../../css/k/kw3oxob1m.css';
import '../../css/y/ydpdmebmh.css';
import '../../css/s/sp_dpobvn.css';
import '../../css/m/mczw11b1c.css';
import '../../css/b/bjlh-gb_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGopDkCciW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ttrxdubnd"/><path class="kw3oxob1m"/><path class="ydpdmebmh"/><path class="sp_dpobvn"/></mask><g mask="url(#SVGopDkCciW)"><path class="mczw11b1c"/><path class="bjlh-gb_p"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:palette-filled"} {...others} />);
}

export default Component;
