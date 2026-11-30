import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/itmwetbos.css';
import '../../css/l/l8kp8o57j.css';
import '../../css/w/w_c60k93f.css';
import '../../css/y/yl4mx3_wf.css';
import '../../css/x/xxysgctjl.css';
import '../../css/r/rwo8d4bxk.css';
import '../../css/h/hbv70069p.css';
import '../../css/u/uup_vrbly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="itmwetbos"/><path class="l8kp8o57j"/><path class="w_c60k93f"/><path class="yl4mx3_wf"/><path class="xxysgctjl"/><path class="rwo8d4bxk"/><path class="hbv70069p"/><path class="uup_vrbly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layout-grid-circles-filled"} {...others} />);
}

export default Component;
