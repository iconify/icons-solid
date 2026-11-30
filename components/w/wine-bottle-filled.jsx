import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/frqqdwujh.css';
import '../../css/h/hc_k_z0dk.css';
import '../../css/x/x8kn_5zmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGkZsogd4g" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="frqqdwujh"/></mask><g mask="url(#SVGkZsogd4g)"><path class="hc_k_z0dk"/><path class="x8kn_5zmh"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wine-bottle-filled"} {...others} />);
}

export default Component;
