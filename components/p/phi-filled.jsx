import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/llp-ktbhk.css';
import '../../css/k/khbus6bdj.css';
import '../../css/n/n0_m4xblh.css';
import '../../css/w/wuovuxbsi.css';
import '../../css/x/x64w0obso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGsRgUVP6T" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="llp-ktbhk"/></mask><mask id="SVGpZgfcwGu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="khbus6bdj"/></mask><g mask="url(#SVGsRgUVP6T)"><path class="n0_m4xblh"/><path class="wuovuxbsi"/></g><g mask="url(#SVGpZgfcwGu)"><path class="x64w0obso"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phi-filled"} {...others} />);
}

export default Component;
