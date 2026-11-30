import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vj5m-eavu.css';
import '../../css/b/bw00ntb7l.css';
import '../../css/l/lb0r12bws.css';
import '../../css/q/q_w5jbcdp.css';
import '../../css/o/oqfv9rb9x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGpSY2qdTm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vj5m-eavu"/><path class="bw00ntb7l"/></mask><g mask="url(#SVGpSY2qdTm)"><path class="lb0r12bws"/></g><path class="q_w5jbcdp"/><path class="oqfv9rb9x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tombstone-filled"} {...others} />);
}

export default Component;
