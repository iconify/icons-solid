import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/myh6kbc8e.css';
import '../../css/e/ev9lb_bjn.css';
import '../../css/v/v__5rbcsb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG1v0EbbKV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="myh6kbc8e"/></mask><g mask="url(#SVG1v0EbbKV)"><path class="ev9lb_bjn"/><path class="v__5rbcsb"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:diamond-minus-filled"} {...others} />);
}

export default Component;
