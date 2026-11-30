import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pno95hhyp.css';
import '../../css/q/q2x1e72xa.css';
import '../../css/f/fb_pykb9f.css';
import '../../css/x/xhkngtbzb.css';
import '../../css/o/ophcb1bem.css';
import '../../css/m/mpkq3-3tw.css';
import '../../css/n/nnvm8ce5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG1l9i39UB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pno95hhyp"/><path class="q2x1e72xa"/><path class="fb_pykb9f"/></mask><g mask="url(#SVG1l9i39UB)"><path class="xhkngtbzb"/></g><path class="ophcb1bem"/><path class="mpkq3-3tw"/><path class="nnvm8ce5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-arrow-up-filled"} {...others} />);
}

export default Component;
