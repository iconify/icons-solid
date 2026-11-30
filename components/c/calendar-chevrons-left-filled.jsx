import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pno95hhyp.css';
import '../../css/y/yvulk6b_q.css';
import '../../css/f/fb_pykb9f.css';
import '../../css/w/wokl27b-v.css';
import '../../css/b/ba07pfbtp.css';
import '../../css/o/ojjffdo-q.css';
import '../../css/q/q15j7dbnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGcGsHDbLE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pno95hhyp"/><path class="yvulk6b_q"/><path class="fb_pykb9f"/></mask><g mask="url(#SVGcGsHDbLE)"><path class="wokl27b-v"/></g><path class="ba07pfbtp"/><path class="ojjffdo-q"/><path class="q15j7dbnk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-chevrons-left-filled"} {...others} />);
}

export default Component;
