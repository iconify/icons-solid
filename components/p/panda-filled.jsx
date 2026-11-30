import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/n1pxasbbx.css';
import '../../css/w/w6rqtqb-f.css';
import '../../css/c/cl1-t66tm.css';
import '../../css/a/ave1owbji.css';
import '../../css/w/wohif1bod.css';
import '../../css/q/q15-psbnu.css';
import '../../css/l/ludczvbpu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGlM5atIVq" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="n1pxasbbx"/><path class="w6rqtqb-f"/><path class="cl1-t66tm"/><path class="ave1owbji"/><path class="wohif1bod"/></mask><g mask="url(#SVGlM5atIVq)"><path class="q15-psbnu"/><path class="ludczvbpu"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:panda-filled"} {...others} />);
}

export default Component;
