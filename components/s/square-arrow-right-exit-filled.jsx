import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j71u-pq_w.css';
import '../../css/h/hpsh0vbkt.css';
import '../../css/s/s55olbcqz.css';
import '../../css/c/c1_g3ojiy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRcThkcSW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j71u-pq_w"/><path class="hpsh0vbkt"/></mask><g mask="url(#SVGRcThkcSW)"><path class="s55olbcqz"/></g><path class="c1_g3ojiy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-right-exit-filled"} {...others} />);
}

export default Component;
