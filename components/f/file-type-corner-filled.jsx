import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/e/ec3pbnb-o.css';
import '../../css/z/z5s73brul.css';
import '../../css/d/dni0toimv.css';
import '../../css/c/c2qlwbbbv.css';
import '../../css/d/dhv1u5xhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="ec3pbnb-o"/></g><path class="z5s73brul"/><path class="dni0toimv"/><path class="c2qlwbbbv"/><path class="dhv1u5xhf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-type-corner-filled"} {...others} />);
}

export default Component;
