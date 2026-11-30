import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/oql6f9vpd.css';
import '../../css/e/e0039vblj.css';
import '../../css/z/zhtia34gq.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGBvdR0byO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oql6f9vpd"/><path class="e0039vblj"/><path class="zhtia34gq"/></mask><g mask="url(#SVGBvdR0byO)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:app-window-filled"} {...others} />);
}

export default Component;
