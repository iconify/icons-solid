import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/pm4cvlhob.css';
import '../../css/g/g82h9sb_i.css';
import '../../css/l/lbomothhx.css';
import '../../css/w/wyo6qccts.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGcUeM2uCi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pm4cvlhob"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g82h9sb_i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lbomothhx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wyo6qccts"/></g></mask><rect mask="url(#SVGcUeM2uCi)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:axis-3d-filled"} {...others} />);
}

export default Component;
