import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/c509xyb1b.css';
import '../../css/a/a00t-7bbw.css';
import '../../css/i/ie_7m7bbc.css';
import '../../css/a/a523h9bda.css';
import '../../css/f/f-nj-ysjf.css';
import '../../css/k/kyegy4w7z.css';
import '../../css/o/oulgzh9pe.css';
import '../../css/m/mxhsgbbas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGOHV5yecm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c509xyb1b"/><path class="a00t-7bbw"/></mask><g mask="url(#SVGOHV5yecm)"><path class="ie_7m7bbc"/></g><path class="a523h9bda"/><path class="f-nj-ysjf"/><path class="kyegy4w7z"/><path class="oulgzh9pe"/><path class="mxhsgbbas"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:snow-filled"} {...others} />);
}

export default Component;
