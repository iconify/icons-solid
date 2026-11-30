import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/t/tq-8534go.css';
import '../../css/g/g7c0scynn.css';
import '../../css/v/vvveltu3d.css';
import '../../css/k/kpg7o_brl.css';
import '../../css/z/z94e_fcly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="tq-8534go"/><path class="g7c0scynn"/><path class="vvveltu3d"/></g><path class="kpg7o_brl"/><path class="z94e_fcly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-lock-filled"} {...others} />);
}

export default Component;
