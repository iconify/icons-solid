import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fb_pykb9f.css';
import '../../css/p/pno95hhyp.css';
import '../../css/q/q2x1e72xa.css';
import '../../css/n/nlrebvbpd.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGq2qMndsA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fb_pykb9f"/><path class="pno95hhyp"/><path class="q2x1e72xa"/><path class="nlrebvbpd"/></mask><g mask="url(#SVGq2qMndsA)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-minus-2-filled"} {...others} />);
}

export default Component;
