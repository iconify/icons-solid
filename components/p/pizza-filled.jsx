import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pl-t2mx8p.css';
import '../../css/x/x1ey7ubyz.css';
import '../../css/c/cr9-5cchk.css';
import '../../css/d/d3z3dc_ap.css';
import '../../css/g/gjn-bwnro.css';
import '../../css/n/ne9bbkb0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGUkMzvbfX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pl-t2mx8p"/><path class="x1ey7ubyz"/><path class="cr9-5cchk"/><path class="d3z3dc_ap"/></mask><g mask="url(#SVGUkMzvbfX)"><path class="gjn-bwnro"/><path class="ne9bbkb0n"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pizza-filled"} {...others} />);
}

export default Component;
